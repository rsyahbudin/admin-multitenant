<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Models\Section;
use Illuminate\Http\Request;

class SectionController extends Controller
{
    /**
     * Store a newly created section for a page.
     */
    public function store(Request $request, Page $page)
    {
        $validated = $request->validate([
            'type' => 'required|string|in:hero,text,gallery,item_list,testimonial,contact',
            'data' => 'nullable|array',
            'sort_order' => 'nullable|integer',
        ]);

        $validated['page_id'] = $page->id;

        // Auto set sort_order to end if not provided
        if (! isset($validated['sort_order'])) {
            $validated['sort_order'] = $page->sections()->max('sort_order') + 1;
        }

        $section = Section::create($validated);

        return redirect()->back()
            ->with('success', 'Section added successfully.');
    }

    /**
     * Update the specified section.
     */
    public function update(Request $request, Section $section)
    {
        $validated = $request->validate([
            'type' => 'required|string|in:hero,text,gallery,item_list,testimonial,contact',
            'data' => 'nullable|array',
            'sort_order' => 'nullable|integer',
        ]);

        $section->update($validated);

        return redirect()->back()
            ->with('success', 'Section updated successfully.');
    }

    /**
     * Remove the specified section.
     */
    public function destroy(Section $section)
    {
        $section->delete();

        return redirect()->back()
            ->with('success', 'Section deleted successfully.');
    }

    /**
     * Reorder sections for a page.
     */
    public function reorder(Request $request, Page $page)
    {
        $validated = $request->validate([
            'sections' => 'required|array',
            'sections.*.id' => 'required|integer|exists:sections,id',
            'sections.*.sort_order' => 'required|integer',
        ]);

        foreach ($validated['sections'] as $sectionData) {
            Section::where('id', $sectionData['id'])
                ->where('page_id', $page->id)
                ->update(['sort_order' => $sectionData['sort_order']]);
        }

        return redirect()->back()
            ->with('success', 'Sections reordered successfully.');
    }
}
