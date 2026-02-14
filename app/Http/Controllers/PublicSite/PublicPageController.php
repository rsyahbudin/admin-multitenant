<?php

namespace App\Http\Controllers\PublicSite;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Item;
use App\Models\Page;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PublicPageController extends Controller
{
    /**
     * Display a public page by slug.
     *
     * The homepage is the page with slug 'home'.
     * All other pages use their slug directly.
     */
    public function show(?string $slug = 'home')
    {
        $page = Page::published()
            ->where('slug', $slug)
            ->with(['sections' => function ($query) {
                $query->orderBy('sort_order');
            }])
            ->firstOrFail();

        $client = app('currentClient');

        // Load items if any section needs them (item_list type)
        $items = null;
        $hasItemList = $page->sections->contains('type', 'item_list');
        if ($hasItemList) {
            $items = Item::all()->groupBy('type');
        }

        // Get published pages for navigation
        $navigation = Page::published()
            ->select('slug', 'title')
            ->orderBy('created_at')
            ->get();

        return Inertia::render('public/show', [
            'page' => $page,
            'items' => $items,
            'navigation' => $navigation,
            'seo' => [
                'title' => $page->meta_title ?? $page->title,
                'description' => $page->meta_description ?? '',
            ],
        ]);
    }

    /**
     * Store a contact message from the public site.
     */
    public function storeContactMessage(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:50',
            'message' => 'required|string|max:2000',
        ]);

        ContactMessage::create($validated);

        return redirect()->back()
            ->with('success', 'Your message has been sent!');
    }
}
