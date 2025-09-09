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
        Schema::create('chalets_booking', function (Blueprint $table) {
            $table->id();
            $table->foreignId('chalet_id')->constrained('chalets')->cascadeonDelete();
            $table -> foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('name');
            $table->string('email')->nullable();
            $table->string('phone_number', 30);
            $table->unsignedInteger('number_of_guests')->default(1);
            $table->decimal('cost', 10, 2)->default(0);
            $table->dateTime('start_time');
            $table->dateTime('end_time');
            $table->unsignedSmallInteger('nights')->default(1);
            $table->boolean('has_additional_services')->default(false);
            $table->text('additional_notes')->nullable();
            $table->foreignId('payment_method_id')->constrained('payment_methods')->cascadeonDelete();
            $table->string('status')->default('pending');
            $table->string('reference')->nullable()->unique();
            $table->timestamps();
            $table->softDeletes();
            $table->index(['chalet_id', 'start_time', 'end_time']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chalets_booking');
    }
};
