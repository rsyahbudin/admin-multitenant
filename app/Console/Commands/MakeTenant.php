<?php

namespace App\Console\Commands;

use App\Models\Client;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class MakeTenant extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'make:tenant';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a new tenant (client) with an admin user and default settings';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Creating a new tenant...');

        // 1. Ask for Client Details
        $name = $this->ask('Client Name (e.g. "My Coffee Shop")', 'New Client');
        $domain = $this->ask('Domain (e.g. "mycoffeeshop" for local dev, or "mycoffeeshop.com")', Str::slug($name));

        if (Client::where('domain', $domain)->exists()) {
            $this->error("A client with key/domain '{$domain}' already exists.");
            return;
        }

        // 2. Ask for Admin User Details
        $adminName = $this->ask('Admin Name', 'Admin');
        $adminEmail = $this->ask('Admin Email', 'admin@' . $domain . '.com');
        $adminPassword = $this->secret('Admin Password (hidden)');

        if (!$adminPassword) {
            $adminPassword = $this->ask('Admin Password (visible)', 'password');
        }

        $this->info("Creating client: {$name} ({$domain})...");

        // 3. Create Client
        $client = Client::create([
            'name' => $name,
            'domain' => $domain,
            'status' => 'active',
        ]);

        // Temporarily bind this new client as currentClient so BelongsToClient trait works if needed,
        // specifically for settings which might rely on it if created via Model::create
        app()->instance('currentClient', $client);

        // 4. Create Admin User
        $user = User::create([
            'client_id' => $client->id,
            'name' => $adminName,
            'email' => $adminEmail,
            'password' => Hash::make($adminPassword),
            'role' => 'admin',
        ]);

        // 5. Create Default Settings
        $this->createDefaultSettings($client);

        $this->newLine();
        $this->info('Tenant created successfully!');
        $this->table(
            ['Details', 'Value'],
            [
                ['Client Name', $name],
                ['Domain / Key', $domain],
                ['Admin Email', $adminEmail],
                ['Admin Password', '******'],
            ]
        );

        $this->newLine();
        $this->comment('To access this tenant in local development:');
        $this->line("URL: http://localhost:8000?tenant={$domain}");
        $this->line("Admin: http://localhost:8000/admin/dashboard?tenant={$domain}");
    }

    protected function createDefaultSettings(Client $client)
    {
        $settings = [
            'business_name' => $client->name,
            'tagline' => 'Best Service in Town',
            'email' => 'contact@' . $client->domain . '.com',
            'phone' => '+62 800 0000 0000',
            'whatsapp_number' => '',
            'whatsapp_message_template' => 'Hi, I found your website and want to ask about...',
            'address' => 'Jakarta, Indonesia',
            'instagram_url' => '',
            'facebook_url' => '',
            'youtube_url' => '',
            'operating_hours' => "Mon-Fri: 09:00 - 17:00",
            'footer_text' => '© ' . date('Y') . ' ' . $client->name . '. All rights reserved.',
            'primary_color' => '#000000',
        ];

        foreach ($settings as $key => $value) {
            Setting::create([
                'client_id' => $client->id,
                'key' => $key,
                'value' => $value,
            ]);
        }
    }
}
