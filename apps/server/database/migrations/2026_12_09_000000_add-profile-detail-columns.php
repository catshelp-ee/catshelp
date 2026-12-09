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
        Schema::table('animals', function (Blueprint $table) {
            $table->string('location_type')->nullable();
            $table->string('town')->nullable();
            $table->string('care_status')->nullable();
            $table->text('image_link')->nullable();
            $table->date('cat_room_arrival_date')->nullable();
            $table->date('adoption_date')->nullable();
            $table->text('find_location_details')->nullable();
            $table->date('last_on_facebook')->nullable();
            $table->date('last_on_website')->nullable();
            $table->text('other_notes')->nullable();
        });

        // treatment_type is the kind of treatment (COMPLEX_VACCINE, RABIES_VACCINE, DEWORMING_MEDICATION);
        // treatment_name is the product given, e.g. "Feligen CRP" or "Milbemax".
        Schema::table('treatments', function (Blueprint $table) {
            $table->renameColumn('treatment_name', 'treatment_type');
        });
        Schema::table('treatments', function (Blueprint $table) {
            $table->string('treatment_name')->nullable()->after('treatment_type');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('animals', function (Blueprint $table) {
            $table->dropColumn([
                'location_type',
                'town',
                'care_status',
                'image_link',
                'cat_room_arrival_date',
                'adoption_date',
                'find_location_details',
                'last_on_facebook',
                'last_on_website',
                'other_notes',
            ]);
        });

        Schema::table('treatments', function (Blueprint $table) {
            $table->dropColumn('treatment_name');
        });
        Schema::table('treatments', function (Blueprint $table) {
            $table->renameColumn('treatment_type', 'treatment_name');
        });
    }
};
