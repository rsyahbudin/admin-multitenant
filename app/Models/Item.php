<?php

namespace App\Models;

use App\Concerns\BelongsToClient;
use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
    use BelongsToClient;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'client_id',
        'type',
        'title',
        'description',
        'price',
        'image',
        'extra_data',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'extra_data' => 'array',
        ];
    }

    /**
     * Scope to filter by item type.
     */
    public function scopeOfType($query, string $type)
    {
        return $query->where('type', $type);
    }
}
