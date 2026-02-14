<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Inertia\Inertia;

class ContactMessageController extends Controller
{
    /**
     * Display a listing of contact messages.
     */
    public function index()
    {
        $messages = ContactMessage::latest()
            ->paginate(20);

        return Inertia::render('admin/contact-messages', [
            'messages' => $messages,
        ]);
    }

    /**
     * Mark a message as read.
     */
    public function markAsRead(ContactMessage $contactMessage)
    {
        $contactMessage->update(['is_read' => true]);

        return redirect()->back()
            ->with('success', 'Message marked as read.');
    }

    /**
     * Delete a message.
     */
    public function destroy(ContactMessage $contactMessage)
    {
        $contactMessage->delete();

        return redirect()->back()
            ->with('success', 'Message deleted.');
    }
}
