<?php

use App\Models\User;
use App\Models\Client;

echo "--- DEBUG START ---\n";

$targetEmail = 'admin@elevasi.com';
$targetDomain = 'elevasi';

$client = Client::where('domain', $targetDomain)->first();
echo "Client ($targetDomain): " . ($client ? "FOUND (ID: {$client->id})" : "NOT FOUND") . "\n";

if ($client) {
    // Check if user exists ANYWHERE
    $userAny = User::withoutGlobalScopes()->where('email', $targetEmail)->first();
    echo "User ($targetEmail) [No Scopes]: " . ($userAny ? "FOUND (ID: {$userAny->id}, Client ID: {$userAny->client_id})" : "NOT FOUND") . "\n";
    
    // Check if user exists within the client scope (simulating logged in state)
    // We manually set the currentClient container binding to simulate the middleware
    app()->instance('currentClient', $client);
    
    $userScoped = User::where('email', $targetEmail)->first();
    echo "User ($targetEmail) [Scoped to Client {$client->id}]: " . ($userScoped ? "FOUND" : "NOT FOUND") . "\n";
}

echo "\n--- RECENT LOGS ---\n";
$logPath = storage_path('logs/laravel.log');
if (file_exists($logPath)) {
    $lines = file($logPath);
    $filtered = array_filter($lines, fn($line) => str_contains($line, 'ResolveTenant'));
    foreach (array_slice($filtered, -10) as $line) {
        echo $line;
    }
} else {
    echo "Log file not found.\n";
}

echo "--- DEBUG END ---\n";
