<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Item;
use App\Models\Page;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the admin dashboard with overview statistics.
     */
    public function index()
    {
        $client = app('currentClient');

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'total_pages' => Page::count(),
                'published_pages' => Page::where('status', 'published')->count(),
                'total_items' => Item::count(),
                'unread_messages' => ContactMessage::unread()->count(),
            ],
            'recent_messages' => ContactMessage::latest()
                ->take(5)
                ->get(),
        ]);
    }
}
