<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Item;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ItemController extends Controller
{
    /**
     * Display a listing of items (filterable by type).
     */
    public function index(Request $request)
    {
        $query = Item::query();

        if ($request->has('type') && $request->type) {
            $query->ofType($request->type);
        }

        $items = $query->latest()->paginate(15);

        return Inertia::render('admin/items/index', [
            'items' => $items,
            'currentType' => $request->type,
            'itemTypes' => ['product', 'menu', 'travel_package', 'portfolio'],
        ]);
    }

    /**
     * Show the form for creating a new item.
     */
    public function create()
    {
        return Inertia::render('admin/items/create', [
            'itemTypes' => ['product', 'menu', 'travel_package', 'portfolio'],
        ]);
    }

    /**
     * Store a newly created item.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|string|in:product,menu,travel_package,portfolio',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'nullable|numeric|min:0',
            'image' => 'nullable|image|max:2048',
            'extra_data' => 'nullable|array',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('items', 'public');
        }

        Item::create($validated);

        return redirect()->route('admin.items.index')
            ->with('success', 'Item created successfully.');
    }

    /**
     * Show the form for editing an item.
     */
    public function edit(Item $item)
    {
        return Inertia::render('admin/items/edit', [
            'item' => $item,
            'itemTypes' => ['product', 'menu', 'travel_package', 'portfolio'],
        ]);
    }

    /**
     * Update the specified item.
     */
    public function update(Request $request, Item $item)
    {
        $validated = $request->validate([
            'type' => 'required|string|in:product,menu,travel_package,portfolio',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'nullable|numeric|min:0',
            'image' => 'nullable|image|max:2048',
            'extra_data' => 'nullable|array',
        ]);

        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($item->image) {
                Storage::disk('public')->delete($item->image);
            }
            $validated['image'] = $request->file('image')->store('items', 'public');
        }

        $item->update($validated);

        return redirect()->route('admin.items.index')
            ->with('success', 'Item updated successfully.');
    }

    /**
     * Remove the specified item.
     */
    public function destroy(Item $item)
    {
        if ($item->image) {
            Storage::disk('public')->delete($item->image);
        }

        $item->delete();

        return redirect()->route('admin.items.index')
            ->with('success', 'Item deleted successfully.');
    }
}
