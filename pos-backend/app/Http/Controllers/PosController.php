<?php

namespace App\Http\Controllers;

use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Product;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PosController extends Controller
{
    public function createSale(Request $request)
    {
        $validated = $request->validate([
            'customer_id' => 'nullable|exists:customers,id',
            'items' => 'required|array|min:1',
            'items.*.type' => 'required|in:product,service',
            'items.*.id' => 'required|integer',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.discount' => 'nullable|numeric|min:0',
            'payment_method' => 'required|string',
            'payment_details' => 'nullable|array',
        ]);

        DB::transaction(function () use ($validated) {
            $subtotal = 0;
            $saleItems = [];

            foreach ($validated['items'] as $itemData) {
                if ($itemData['type'] === 'product') {
                    $product = Product::findOrFail($itemData['id']);
                    $unitPrice = $product->price;
                    // Check stock
                    if ($product->quantity < $itemData['quantity']) {
                        throw new \Exception("Insufficient stock for {$product->name}");
                    }
                    // Reduce stock
                    $product->decrement('quantity', $itemData['quantity']);
                } else {
                    $service = Service::findOrFail($itemData['id']);
                    $unitPrice = $service->base_price;
                }

                $discount = $itemData['discount'] ?? 0;
                $total = ($unitPrice * $itemData['quantity']) - $discount;

                $saleItems[] = [
                    'item_type' => $itemData['type'] === 'product' ? Product::class : Service::class,
                    'item_id' => $itemData['id'],
                    'quantity' => $itemData['quantity'],
                    'unit_price' => $unitPrice,
                    'discount' => $discount,
                    'total' => $total,
                    'options' => $itemData['options'] ?? null,
                ];

                $subtotal += $total;
            }

            // Calculate tax (12% VAT for Philippines)
            $taxAmount = $subtotal * 0.12;
            $totalAmount = $subtotal + $taxAmount;

            $sale = Sale::create([
                'receipt_number' => 'TEMP-' . time(), // Will be updated after save
                'customer_id' => $validated['customer_id'] ?? null,
                'user_id' => auth()->id() ?? 1, // Default to admin user
                'subtotal' => $subtotal,
                'tax_amount' => $taxAmount,
                'discount_amount' => 0, // Could be calculated separately
                'total_amount' => $totalAmount,
                'payment_method' => $validated['payment_method'],
                'payment_details' => $validated['payment_details'] ?? null,
                'transaction_date' => now(),
            ]);

            // Update receipt number
            $sale->update(['receipt_number' => $sale->generateReceiptNumber()]);

            // Create sale items
            foreach ($saleItems as $item) {
                $item['sale_id'] = $sale->id;
                SaleItem::create($item);
            }

            return $sale->load('saleItems.item', 'customer');
        });

        return response()->json(['message' => 'Sale completed successfully']);
    }

    public function getReceipt($saleId)
    {
        $sale = Sale::with(['saleItems.item', 'customer', 'user'])->findOrFail($saleId);

        return response()->json([
            'sale' => $sale,
            'receipt_data' => $this->formatReceipt($sale)
        ]);
    }

    private function formatReceipt($sale)
    {
        return [
            'header' => 'YOUR STORE NAME',
            'address' => 'Store Address',
            'receipt_number' => $sale->receipt_number,
            'date' => $sale->transaction_date->format('Y-m-d H:i:s'),
            'cashier' => $sale->user->name ?? 'System',
            'customer' => $sale->customer?->name ?? 'Walk-in Customer',
            'items' => $sale->saleItems->map(function ($item) {
                return [
                    'name' => $item->item->name,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'discount' => $item->discount,
                    'total' => $item->total,
                ];
            }),
            'subtotal' => $sale->subtotal,
            'tax' => $sale->tax_amount,
            'total' => $sale->total_amount,
            'payment_method' => $sale->payment_method,
        ];
    }
}
