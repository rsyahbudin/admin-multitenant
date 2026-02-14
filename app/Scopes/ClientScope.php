<?php

namespace App\Scopes;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Scope;

class ClientScope implements Scope
{
    /**
     * Apply the scope to a given Eloquent query builder.
     *
     * Automatically filters all queries by the current tenant's client_id.
     */
    public function apply(Builder $builder, Model $model): void
    {
        $client = app('currentClient');

        if ($client) {
            $builder->where($model->getTable() . '.client_id', $client->id);
        }
    }
}
