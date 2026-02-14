<?php

namespace Database\Seeders;

use App\Models\Client;
use App\Models\ContactMessage;
use App\Models\Item;
use App\Models\Page;
use App\Models\Section;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // ── Create Demo Client ──────────────────────────────────────────
        $client = Client::create([
            'name' => 'Demo Cafe',
            'domain' => 'localhost',
            'status' => 'active',
        ]);

        // Bind client so BelongsToClient auto-sets client_id
        app()->instance('currentClient', $client);

        // ── Create Admin User ───────────────────────────────────────────
        User::create([
            'client_id' => $client->id,
            'name' => 'Admin User',
            'email' => 'admin@demo.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // ── Create Default Settings ─────────────────────────────────────
        $settings = [
            'business_name' => 'Demo Cafe & Restaurant',
            'tagline' => 'The best coffee in town',
            'email' => 'hello@democafe.com',
            'phone' => '+62 812 3456 7890',
            'whatsapp_number' => '6281234567890',
            'whatsapp_message_template' => 'Hi! I would like to order from Demo Cafe.',
            'address' => 'Jl. Contoh No. 123, Jakarta, Indonesia',
            'instagram_url' => 'https://instagram.com/democafe',
            'operating_hours' => "Mon-Fri: 08:00 - 22:00\nSat-Sun: 09:00 - 23:00",
            'footer_text' => '© 2025 Demo Cafe. All rights reserved.',
            'primary_color' => '#8B5E3C',
            'secondary_color' => '#D4A574',
        ];

        foreach ($settings as $key => $value) {
            Setting::create([
                'client_id' => $client->id,
                'key' => $key,
                'value' => $value,
            ]);
        }

        // ── Create Pages with Sections ──────────────────────────────────
        $homePage = Page::create([
            'client_id' => $client->id,
            'slug' => 'home',
            'title' => 'Home',
            'meta_title' => 'Demo Cafe - The Best Coffee in Town',
            'meta_description' => 'Welcome to Demo Cafe. We serve the finest coffee and food in Jakarta.',
            'status' => 'published',
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $homePage->id,
            'type' => 'hero',
            'data' => [
                'title' => 'Welcome to Demo Cafe',
                'subtitle' => 'Experience the finest coffee and cuisine in the heart of the city',
                'cta_text' => 'View Our Menu',
                'cta_link' => '/menu',
                'background_image' => null,
            ],
            'sort_order' => 1,
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $homePage->id,
            'type' => 'text',
            'data' => [
                'title' => 'Our Story',
                'content' => 'Founded in 2020, Demo Cafe has been serving the finest coffee and food to our community. We source our beans from the best farms across Indonesia and roast them to perfection.',
            ],
            'sort_order' => 2,
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $homePage->id,
            'type' => 'item_list',
            'data' => [
                'title' => 'Our Menu Highlights',
                'item_type' => 'menu',
                'show_price' => true,
                'show_whatsapp' => true,
            ],
            'sort_order' => 3,
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $homePage->id,
            'type' => 'testimonial',
            'data' => [
                'title' => 'What Our Customers Say',
                'testimonials' => [
                    ['name' => 'Sarah J.', 'text' => 'Best coffee in town! The atmosphere is amazing.', 'rating' => 5],
                    ['name' => 'Budi R.', 'text' => 'Great food and friendly service. Highly recommended!', 'rating' => 5],
                    ['name' => 'Maria L.', 'text' => 'My go-to cafe for meetings. Love the pastries.', 'rating' => 4],
                ],
            ],
            'sort_order' => 4,
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $homePage->id,
            'type' => 'contact',
            'data' => [
                'title' => 'Get in Touch',
                'show_form' => true,
                'show_map' => true,
                'show_whatsapp' => true,
            ],
            'sort_order' => 5,
        ]);

        // Menu page
        $menuPage = Page::create([
            'client_id' => $client->id,
            'slug' => 'menu',
            'title' => 'Menu',
            'meta_title' => 'Our Menu - Demo Cafe',
            'meta_description' => 'Browse our full menu of coffee, food, and beverages.',
            'status' => 'published',
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $menuPage->id,
            'type' => 'hero',
            'data' => [
                'title' => 'Our Menu',
                'subtitle' => 'Crafted with love, served with care',
            ],
            'sort_order' => 1,
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $menuPage->id,
            'type' => 'item_list',
            'data' => [
                'title' => 'Full Menu',
                'item_type' => 'menu',
                'show_price' => true,
                'show_whatsapp' => true,
            ],
            'sort_order' => 2,
        ]);

        // About page
        $aboutPage = Page::create([
            'client_id' => $client->id,
            'slug' => 'about',
            'title' => 'About Us',
            'meta_title' => 'About - Demo Cafe',
            'meta_description' => 'Learn about our story and mission.',
            'status' => 'published',
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $aboutPage->id,
            'type' => 'text',
            'data' => [
                'title' => 'About Demo Cafe',
                'content' => "Demo Cafe was founded with a simple mission: to bring the best Indonesian coffee to everyone.\n\nOur journey started in a small corner of Jakarta, and today we serve hundreds of happy customers every day. We believe in sustainable sourcing, quality ingredients, and creating a welcoming space for our community.",
            ],
            'sort_order' => 1,
        ]);

        Section::create([
            'client_id' => $client->id,
            'page_id' => $aboutPage->id,
            'type' => 'gallery',
            'data' => [
                'title' => 'Our Space',
                'images' => [],
            ],
            'sort_order' => 2,
        ]);

        // ── Create Sample Menu Items ────────────────────────────────────
        $menuItems = [
            ['title' => 'Espresso', 'description' => 'Rich and bold single shot', 'price' => 25000],
            ['title' => 'Cappuccino', 'description' => 'Espresso with steamed milk foam', 'price' => 35000],
            ['title' => 'Latte', 'description' => 'Smooth espresso with steamed milk', 'price' => 38000],
            ['title' => 'Nasi Goreng Special', 'description' => 'Indonesian fried rice with egg and chicken', 'price' => 45000],
            ['title' => 'Club Sandwich', 'description' => 'Triple-layer sandwich with fries', 'price' => 55000],
            ['title' => 'Croissant', 'description' => 'Freshly baked butter croissant', 'price' => 28000],
        ];

        foreach ($menuItems as $item) {
            Item::create([
                'client_id' => $client->id,
                'type' => 'menu',
                'title' => $item['title'],
                'description' => $item['description'],
                'price' => $item['price'],
            ]);
        }

        // ── Create Sample Contact Message ───────────────────────────────
        ContactMessage::create([
            'client_id' => $client->id,
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'phone' => '081234567890',
            'message' => 'Hi, I would like to make a reservation for 10 people this Saturday evening.',
            'is_read' => false,
        ]);
    }
}
