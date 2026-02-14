<?php

use App\Http\Controllers\PublicSite\PublicPageController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Admin routes are in routes/admin.php (loaded via bootstrap/app.php).
| Public tenant-facing routes are defined here.
|
*/

// Auth routes (handled by Fortify, keep the dashboard accessible)
Route::get('dashboard', function () {
    return redirect()->route('admin.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

require __DIR__.'/settings.php';

// Public contact form submission
Route::post('/contact', [PublicPageController::class, 'storeContactMessage'])->name('public.contact');

// Public pages — MUST be last (catch-all)
Route::get('/{slug?}', [PublicPageController::class, 'show'])
    ->where('slug', '^(?!admin|login|register|forgot-password|reset-password|email|two-factor).*$')
    ->name('public.page');
