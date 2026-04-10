<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\Product;
use App\Models\Service;
use App\Models\Customer;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@pos.com',
            'password' => 'password123',
            'role' => 'admin',
        ]);

        // Create categories
        $categories = [
            ['name' => 'Office Supplies', 'description' => 'Pens, paper, notebooks, etc.'],
            ['name' => 'Furniture', 'description' => 'Chairs, tables, cabinets'],
            ['name' => 'Electronics', 'description' => 'Printers, calculators, etc.'],
            ['name' => 'Services', 'description' => 'Printing and binding services'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }

        // Create sample products
        $products = [
            [
                'name' => 'Ballpoint Pen (Blue)',
                'description' => 'Smooth writing blue ballpoint pen',
                'sku' => 'PEN-BLUE-001',
                'barcode' => '123456789012',
                'price' => 15.00,
                'cost_price' => 8.00,
                'quantity' => 100,
                'min_stock_level' => 20,
                'category_id' => 1,
                'is_active' => true,
                'is_service' => false,
            ],
            [
                'name' => 'A4 Bond Paper (500 sheets)',
                'description' => 'Premium quality A4 bond paper',
                'sku' => 'PAPER-A4-001',
                'barcode' => '123456789013',
                'price' => 250.00,
                'cost_price' => 180.00,
                'quantity' => 50,
                'min_stock_level' => 10,
                'category_id' => 1,
                'is_active' => true,
                'is_service' => false,
            ],
            [
                'name' => 'Office Chair',
                'description' => 'Comfortable ergonomic office chair',
                'sku' => 'CHAIR-OFF-001',
                'barcode' => '123456789014',
                'price' => 2500.00,
                'cost_price' => 1800.00,
                'quantity' => 25,
                'min_stock_level' => 5,
                'category_id' => 2,
                'is_active' => true,
                'is_service' => false,
            ],
            [
                'name' => 'Wireless Mouse',
                'description' => 'Optical wireless mouse with USB receiver',
                'sku' => 'MOUSE-WL-001',
                'barcode' => '123456789015',
                'price' => 350.00,
                'cost_price' => 250.00,
                'quantity' => 30,
                'min_stock_level' => 8,
                'category_id' => 3,
                'is_active' => true,
                'is_service' => false,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }

        // Create services
        $services = [
            [
                'name' => 'Black & White Photocopy (A4)',
                'description' => 'Standard B&W photocopy service',
                'service_type' => 'photocopy',
                'base_price' => 3.00,
                'unit' => 'page',
                'options' => ['paper_size' => ['A4', 'A3', 'Legal'], 'color' => ['bw', 'color']],
            ],
            [
                'name' => 'Color Photocopy (A4)',
                'description' => 'Full color photocopy service',
                'service_type' => 'photocopy',
                'base_price' => 8.00,
                'unit' => 'page',
                'options' => ['paper_size' => ['A4', 'A3'], 'color' => ['color']],
            ],
            [
                'name' => 'Document Binding (Short)',
                'description' => 'Plastic binding for documents up to 100 pages',
                'service_type' => 'binding',
                'base_price' => 25.00,
                'unit' => 'document',
                'options' => ['binding_type' => ['plastic', 'spiral'], 'size' => ['short', 'long']],
            ],
            [
                'name' => 'Lamination (A4)',
                'description' => 'Document lamination service',
                'service_type' => 'lamination',
                'base_price' => 15.00,
                'unit' => 'document',
                'options' => ['size' => ['A4', 'A3', 'ID'], 'thickness' => ['standard', 'thick']],
            ],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }

        // Create sample customers
        $customers = [
            [
                'name' => 'Juan Dela Cruz',
                'email' => 'juan@example.com',
                'password' => 'password123',
                'phone' => '+63 912 345 6789',
                'address' => '123 Rizal Street, Manila',
                'customer_type' => 'retail',
                'loyalty_points' => 150,
            ],
            [
                'name' => 'ABC Corporation',
                'email' => 'procurement@abc-corp.com',
                'password' => 'password123',
                'phone' => '+63 2 123 4567',
                'address' => '456 Business District, Makati',
                'customer_type' => 'business',
                'company_name' => 'ABC Corporation',
                'tin' => '123-456-789-000',
                'credit_limit' => 50000.00,
                'current_balance' => 12500.00,
            ],
        ];

        foreach ($customers as $customer) {
            Customer::create($customer);
        }

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
    }
}