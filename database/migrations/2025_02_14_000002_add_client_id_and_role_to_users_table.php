<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->foreignId('client_id')
                ->nullable()
                ->after('id')
                ->constrained('clients')
                ->cascadeOnDelete();

            $table->enum('role', ['admin', 'editor'])->default('admin')->after('email');

            $table->index('client_id');

            // Drop existing unique on email, replace with composite unique
            $table->dropUnique(['email']);
            $table->unique(['client_id', 'email']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['client_id']);
            $table->dropUnique(['client_id', 'email']);
            $table->dropIndex(['client_id']);
            $table->dropColumn(['client_id', 'role']);
            $table->unique('email');
        });
    }
};
