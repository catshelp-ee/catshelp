<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Move foster home fields onto users.
        Schema::table('users', function (Blueprint $table) {
            $table->string('location')->nullable();
            $table->dateTime('foster_home_start_date', 3)->nullable();
            $table->dateTime('foster_home_end_date', 3)->nullable();
            $table->unsignedInteger('catshelp_mentor_id')->nullable();
        });

        DB::statement('
            UPDATE users u
            JOIN foster_homes fh ON fh.user_id = u.id
            SET u.location = fh.location,
                u.foster_home_start_date = fh.start_date,
                u.foster_home_end_date = fh.end_date,
                u.catshelp_mentor_id = fh.catshelp_mentor_id
        ');

        // 2. Point the pivot at users instead of foster homes.
        Schema::table('animals_to_foster_homes', function (Blueprint $table) {
            $table->dropForeign('animals_to_foster_homes_animal_id_fkey');
            $table->dropForeign('animals_to_foster_homes_foster_home_id_fkey');
            $table->unsignedInteger('user_id')->nullable()->after('animal_id');
        });

        DB::statement('
            UPDATE animals_to_foster_homes afh
            JOIN foster_homes fh ON fh.id = afh.foster_home_id
            SET afh.user_id = fh.user_id
        ');

        Schema::table('animals_to_foster_homes', function (Blueprint $table) {
            $table->dropUnique('animals_to_foster_homes_animal_id_foster_home_id_key');
            $table->dropIndex('animals_to_foster_homes_foster_home_id_fkey');
            $table->dropColumn('foster_home_id');
            $table->renameColumn('foster_home_end_date', 'end_date');
        });

        Schema::table('animals_to_foster_homes', function (Blueprint $table) {
            $table->unsignedInteger('user_id')->nullable(false)->change();
            $table->dateTime('start_date', 3)->nullable()->after('user_id');
        });

        Schema::rename('animals_to_foster_homes', 'animals_to_users');

        Schema::table('animals_to_users', function (Blueprint $table) {
            $table->unique(['animal_id', 'user_id'], 'animals_to_users_animal_id_user_id_key');
            $table->index('user_id', 'animals_to_users_user_id_fkey');
            $table->foreign('animal_id', 'animals_to_users_animal_id_fkey')->references('id')->on('animals')->onUpdate('cascade')->onDelete('restrict');
            $table->foreign('user_id', 'animals_to_users_user_id_fkey')->references('id')->on('users')->onUpdate('cascade')->onDelete('restrict');
        });

        // 3. Foster homes are now just users.
        Schema::drop('foster_homes');
    }

    public function down(): void
    {
        Schema::create('foster_homes', function (Blueprint $table) {
            $table->increments('id');
            $table->string('location')->nullable();
            $table->unsignedInteger('user_id')->unique();
            $table->dateTime('start_date', 3)->nullable();
            $table->dateTime('end_date', 3)->nullable();
            $table->unsignedInteger('catshelp_mentor_id')->nullable();
            $table->foreign('user_id', 'foster_homes_user_id_fkey')->references('id')->on('users')->onUpdate('cascade')->onDelete('restrict');
        });

        // Every user that has foster data or fosters an animal gets a foster home back.
        DB::statement('
            INSERT INTO foster_homes (user_id, location, start_date, end_date, catshelp_mentor_id)
            SELECT u.id, u.location, u.foster_home_start_date, u.foster_home_end_date, u.catshelp_mentor_id
            FROM users u
            WHERE u.location IS NOT NULL
               OR u.foster_home_start_date IS NOT NULL
               OR u.foster_home_end_date IS NOT NULL
               OR u.catshelp_mentor_id IS NOT NULL
               OR EXISTS (SELECT 1 FROM animals_to_users atu WHERE atu.user_id = u.id)
        ');

        Schema::table('animals_to_users', function (Blueprint $table) {
            $table->dropForeign('animals_to_users_animal_id_fkey');
            $table->dropForeign('animals_to_users_user_id_fkey');
            $table->unsignedInteger('foster_home_id')->nullable()->after('animal_id');
        });

        DB::statement('
            UPDATE animals_to_users atu
            JOIN foster_homes fh ON fh.user_id = atu.user_id
            SET atu.foster_home_id = fh.id
        ');

        Schema::table('animals_to_users', function (Blueprint $table) {
            $table->dropUnique('animals_to_users_animal_id_user_id_key');
            $table->dropIndex('animals_to_users_user_id_fkey');
            $table->dropColumn(['user_id', 'start_date']);
            $table->renameColumn('end_date', 'foster_home_end_date');
        });

        Schema::table('animals_to_users', function (Blueprint $table) {
            $table->unsignedInteger('foster_home_id')->nullable(false)->change();
        });

        Schema::rename('animals_to_users', 'animals_to_foster_homes');

        Schema::table('animals_to_foster_homes', function (Blueprint $table) {
            $table->unique(['animal_id', 'foster_home_id'], 'animals_to_foster_homes_animal_id_foster_home_id_key');
            $table->index('foster_home_id', 'animals_to_foster_homes_foster_home_id_fkey');
            $table->foreign('animal_id', 'animals_to_foster_homes_animal_id_fkey')->references('id')->on('animals')->onUpdate('cascade')->onDelete('restrict');
            $table->foreign('foster_home_id', 'animals_to_foster_homes_foster_home_id_fkey')->references('id')->on('foster_homes')->onUpdate('cascade')->onDelete('restrict');
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['location', 'foster_home_start_date', 'foster_home_end_date', 'catshelp_mentor_id']);
        });
    }
};
