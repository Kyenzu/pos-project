<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ServiceJob extends Model
{
    protected $fillable = [
        'service_id',
        'customer_id',
        'job_number',
        'status',
        'service_options',
        'quantity',
        'unit_price',
        'total_price',
        'notes',
        'started_at',
        'completed_at',
    ];

    protected $casts = [
        'service_options' => 'array',
        'unit_price' => 'decimal:2',
        'total_price' => 'decimal:2',
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    public function customer(): BelongsTo
    {
        return $this->belongsTo(Customer::class);
    }

    public function generateJobNumber(): string
    {
        return 'JOB-' . date('Ymd') . '-' . str_pad($this->id, 4, '0', STR_PAD_LEFT);
    }
}
