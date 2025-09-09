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
        Schema::create('chalets', function (Blueprint $table) {
            $table -> id();
            $table -> string('logo');
            $table -> string('name');
            $table -> string('email') -> unique();
            $table -> string('phone_number');
            $table -> foreignId('country_id') -> constrained('countries') -> cascadeOnDelete();
            $table -> foreignId('zone_id') -> constrained('zones') -> cascadeOnDelete();
            $table -> string('address') -> nullable();
            $table -> decimal('lat', 10, 7) -> nullable();
            $table -> decimal('lng', 10, 7) -> nullable();
            $table -> unsignedInteger('price');
            $table -> unsignedInteger('price_per_additional_guest');
            $table -> string('currency');
            $table -> unsignedInteger('max_guests');
            $table -> unsignedInteger('max_additional_guests');
            $table -> boolean('only_daily');
            $table -> unsignedInteger('max_nights')->nullable();
            $table -> unsignedInteger('bedrooms');
            $table -> unsignedInteger('bathrooms');
            $table -> boolean('online_payment');
            $table -> text('description');
            $table -> boolean('available');
            $table -> boolean('additional_features');
            $table -> string('slug') -> unique();
            $table -> timestamps();
            $table -> softDeletes();
            $table -> index(['country_id', 'zone_id']);
            $table -> index(['available']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chalets');
    }
};
