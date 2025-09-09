<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{

    public function up(): void
    {
        Schema::create('added_additional_services', function (Blueprint $table) {
            $table->id();
            $table->foreignId('services_id')->nullable()->constrained('additional_services')->cascadeonDelete();
            $table->foreignId('chalet_id')->nullable()->constrained('chalets')->cascadeonDelete();
            $table->foreignId('venue_id')->nullable()->constrained('venues')->cascadeonDelete();
            $table->string('type');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('added_additional_services');
    }
};
