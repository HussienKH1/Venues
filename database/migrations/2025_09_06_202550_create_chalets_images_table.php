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
        Schema::create('chalets_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('chalet_id')->constrained('chalets')->cascadeonDelete();
            $table->foreignId('type_id') -> constrained('chalets_images_type')->cascadeonDelete();
            $table->string('url');
            $table->text('description');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chalets_images');
    }
};
