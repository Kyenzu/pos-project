<?php

use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\PosController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CustomerAuthController;
use Illuminate\Http\Request;

// Public login routes
Route::post('/login', [AuthController::class, 'unifiedLogin']);

// Admin Auth Routes (public)
Route::post('/admin/login', [AuthController::class, 'login']);
Route::post('/admin/register', [AuthController::class, 'register']);

// Customer Auth Routes (public)
Route::post('/customer/login', [CustomerAuthController::class, 'login']);
Route::post('/customer/register', [CustomerAuthController::class, 'register']);

// Authenticated routes for any valid token
Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
});

// Admin Routes (protected)
Route::middleware(['auth:sanctum', 'admin.auth'])->group(function () {
    Route::post('/admin/logout', [AuthController::class, 'logout']);
    Route::get('/admin/me', [AuthController::class, 'me']);
    
    // Products management (admin only)
    Route::apiResource('products', ProductController::class);
    
    // Categories management
    Route::apiResource('categories', CategoryController::class);
    
    // Services management
    Route::apiResource('services', ServiceController::class);
});

// Customer Routes (protected)
Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/customer/logout', [CustomerAuthController::class, 'logout']);
    Route::get('/customer/me', [CustomerAuthController::class, 'me']);
    
    // Customer can view products and customers
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{product}', [ProductController::class, 'show']);
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/services', [ServiceController::class, 'index']);
});

// Public Routes (no auth needed)
Route::middleware('api')->group(function () {
    // Customers (CRUD)
    Route::apiResource('customers', CustomerController::class);

    // POS Operations
    Route::post('/pos/sale', [PosController::class, 'createSale']);
    Route::get('/pos/receipt/{saleId}', [PosController::class, 'getReceipt']);
});
