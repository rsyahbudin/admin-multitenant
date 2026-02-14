<?php

namespace App\Concerns;

use App\Models\Client;
use App\Scopes\ClientScope;

/**
 * Trait for models that belong to a tenant (client).
 *
 * Automatically:
 * - Applies ClientScope to filter queries by current tenant
 * - Sets client_id when creating new records
 * - Defines client() relationship
 */
trait BelongsToClient
{
    /**
     * Boot the trait.
     */
    public static function bootBelongsToClient(): void
    {
        static::addGlobalScope(new ClientScope());

        static::creating(function ($model) {
            if (! $model->client_id && app('currentClient')) {
                $model->client_id = app('currentClient')->id;
            }
        });
    }

    /**
     * Get the client that owns this model.
     */
    public function client()
    {
        return $this->belongsTo(Client::class);
    }
}
