<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Service extends Model
{
    protected $fillable = [
        'name',
        'description',
        'service_type',
        'base_price',
        'unit',
        'options',
    ];

    protected $casts = [
        'base_price' => 'decimal:2',
        'options' => 'array',
    ];

    public function serviceJobs(): HasMany
    {
        return $this->hasMany(ServiceJob::class);
    }
}
