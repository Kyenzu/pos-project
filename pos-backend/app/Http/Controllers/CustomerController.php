<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index()
    {
        return Customer::all();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'customer_type' => 'required|in:retail,business',
            'company_name' => 'nullable|string',
            'tin' => 'nullable|string',
            'credit_limit' => 'nullable|numeric|min:0',
        ]);

        return Customer::create($validated);
    }

    public function show(Customer $customer)
    {
        return $customer->load(['sales', 'serviceJobs']);
    }

    public function update(Request $request, Customer $customer)
    {
        $validated = $request->validate([
            'name' => 'string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'customer_type' => 'in:retail,business',
            'company_name' => 'nullable|string',
            'tin' => 'nullable|string',
            'credit_limit' => 'nullable|numeric|min:0',
        ]);

        $customer->update($validated);
        return $customer;
    }

    public function destroy(Customer $customer)
    {
        $customer->delete();
        return response()->noContent();
    }
}
