<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdminRole
{
    /**
     * Handle an incoming request.
     *
     * Ensures the authenticated user belongs to the current tenant
     * and has an admin or editor role.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        $client = app('currentClient');

        if (! $user || ! $client) {
            abort(403, 'Unauthorized.');
        }

        // Verify user belongs to the current tenant
        if ($user->client_id !== $client->id) {
            abort(403, 'You do not belong to this tenant.');
        }

        // Verify user has admin or editor role
        if (! in_array($user->role, ['admin', 'editor'])) {
            abort(403, 'Insufficient permissions.');
        }

        return $next($request);
    }
}
