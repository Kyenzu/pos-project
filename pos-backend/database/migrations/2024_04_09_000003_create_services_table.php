<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Printing, Photocopying, Binding, Lamination
            $table->text('description')->nullable();
            $table->string('service_type'); // printing, binding, etc.
            $table->decimal('base_price', 8, 2);
            $table->string('unit')->default('piece'); // piece, page, document
            $table->json('options')->nullable(); // color options, paper sizes, etc.
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
