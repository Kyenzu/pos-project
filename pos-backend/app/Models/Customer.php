<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Customer extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'phone',
        'address',
        'customer_type',
        'company_name',
        'tin',
        'credit_limit',
        'current_balance',
        'loyalty_points',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'credit_limit' => 'decimal:2',
        'current_balance' => 'decimal:2',
        'password' => 'hashed',
    ];

    public function sales(): HasMany
    {
        return $this->hasMany(Sale::class);
    }

    public function serviceJobs(): HasMany
    {
        return $this->hasMany(ServiceJob::class);
    }

    public function isBusinessCustomer(): bool
    {
        return $this->customer_type === 'business';
    }

    public function hasAvailableCredit($amount): bool
    {
        return $this->current_balance + $amount <= $this->credit_limit;
    }
}
