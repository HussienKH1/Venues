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
        Schema::create('venues_booking', function (Blueprint $table) {
            $table -> id();
            $table -> foreignId('venue_id')->constrained('venues')->cascadeOnDelete();
            $table -> foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table -> string('name');
            $table -> string('email');
            $table -> string('phone_number');
            $table -> unsignedInteger('number_of_guests');
            $table -> unsignedInteger('cost');
            $table -> dateTime('start_at');
            $table -> dateTime('end_at');
            $table -> unsignedBigInteger('type');
            $table -> boolean('additional_services');
            $table -> text('additional_notes'); 
            $table -> foreignId('payment_method_id')->nullable()->constrained('payment_methods')->nullOnDelete();
            $table -> foreignId('type_id')->nullable()->constrained('venues_type')->nullOnDelete();
            $table -> string('status') -> default('pending');
            $table -> string('reference') -> nullable() -> unique();
            $table -> timestamps();
            $table -> index(['venue_id', 'start_at', 'end_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('venues_booking');
    }
};
