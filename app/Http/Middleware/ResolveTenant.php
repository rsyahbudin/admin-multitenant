<?php

namespace App\Http\Middleware;

use App\Models\Client;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ResolveTenant
{
    /**
     * Handle an incoming request.
     *
     * Resolves the current tenant by:
     * 1. Domain lookup from the request host
     * 2. Fallback: X-Tenant header (for local dev/testing)
     * 3. Fallback: ?tenant= query param (for local dev/testing)
     */
    public function handle(Request $request, Closure $next): Response
    {
        $domain = $request->getHost();
        \Illuminate\Support\Facades\Log::info('ResolveTenant: Start', ['host' => $domain, 'method' => $request->method(), 'url' => $request->fullUrl()]);


        // For local development, support header and query param fallback
        if (app()->environment('local')) {
            $domain = $request->header('X-Tenant', $request->query('tenant', $domain));
            \Illuminate\Support\Facades\Log::info('ResolveTenant: Local Env Check', ['domain' => $domain, 'query_tenant' => $request->query('tenant')]);
        }

        $client = Client::where('domain', $domain)
            ->where('status', 'active')
            ->first();

        if (! $client) {
            abort(404, 'Tenant not found.');
        }

        // Bind client to the service container
        \Illuminate\Support\Facades\Log::info('ResolveTenant: Client Resolved', ['client_id' => $client->id, 'client_name' => $client->name]);
        app()->instance('currentClient', $client);

        // Share with the request for easier access
        $request->merge(['currentClient' => $client]);

        return $next($request);
    }
}
