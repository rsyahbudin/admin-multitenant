<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingController extends Controller
{
    /**
     * All available setting keys with their labels and types.
     */
    protected array $settingKeys = [
        'logo' => ['label' => 'Logo URL', 'type' => 'text'],
        'favicon' => ['label' => 'Favicon URL', 'type' => 'text'],
        'business_name' => ['label' => 'Business Name', 'type' => 'text'],
        'tagline' => ['label' => 'Tagline', 'type' => 'text'],
        'email' => ['label' => 'Email', 'type' => 'email'],
        'phone' => ['label' => 'Phone', 'type' => 'text'],
        'whatsapp_number' => ['label' => 'WhatsApp Number', 'type' => 'text'],
        'whatsapp_message_template' => ['label' => 'WhatsApp Message Template', 'type' => 'textarea'],
        'address' => ['label' => 'Address', 'type' => 'textarea'],
        'google_maps_embed' => ['label' => 'Google Maps Embed URL', 'type' => 'text'],
        'facebook_url' => ['label' => 'Facebook URL', 'type' => 'url'],
        'instagram_url' => ['label' => 'Instagram URL', 'type' => 'url'],
        'tiktok_url' => ['label' => 'TikTok URL', 'type' => 'url'],
        'youtube_url' => ['label' => 'YouTube URL', 'type' => 'url'],
        'linkedin_url' => ['label' => 'LinkedIn URL', 'type' => 'url'],
        'operating_hours' => ['label' => 'Operating Hours', 'type' => 'textarea'],
        'footer_text' => ['label' => 'Footer Text', 'type' => 'textarea'],
        'primary_color' => ['label' => 'Primary Color', 'type' => 'color'],
        'secondary_color' => ['label' => 'Secondary Color', 'type' => 'color'],
    ];

    /**
     * Display the settings page.
     */
    public function index()
    {
        $settings = Setting::pluck('value', 'key')->toArray();

        return Inertia::render('admin/settings', [
            'settings' => $settings,
            'settingKeys' => $this->settingKeys,
        ]);
    }

    /**
     * Update settings (bulk key-value update).
     */
    public function update(Request $request)
    {
        $client = app('currentClient');

        $validated = $request->validate([
            'settings' => 'required|array',
            'settings.*' => 'nullable|string|max:2000',
        ]);

        foreach ($validated['settings'] as $key => $value) {
            if (! array_key_exists($key, $this->settingKeys)) {
                continue;
            }

            Setting::updateOrCreate(
                ['client_id' => $client->id, 'key' => $key],
                ['value' => $value]
            );
        }

        return redirect()->back()
            ->with('success', 'Settings updated successfully.');
    }
}
