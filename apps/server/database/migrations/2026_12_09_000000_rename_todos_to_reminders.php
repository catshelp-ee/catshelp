<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::rename('todos', 'reminders');

        // Constraint names don't follow a table rename, so rename them too.
        // The FK is dropped first because the unique index backs it.
        Schema::table('reminders', function (Blueprint $table) {
            $table->dropForeign('todos_animal_id_fkey');
            $table->renameIndex('todos_animal_id_type_key', 'reminders_animal_id_type_key');
            $table->foreign('animal_id', 'reminders_animal_id_fkey')->references('id')->on('animals')->onUpdate('cascade')->onDelete('restrict');
        });
    }

    public function down(): void
    {
        Schema::table('reminders', function (Blueprint $table) {
            $table->dropForeign('reminders_animal_id_fkey');
            $table->renameIndex('reminders_animal_id_type_key', 'todos_animal_id_type_key');
            $table->foreign('animal_id', 'todos_animal_id_fkey')->references('id')->on('animals')->onUpdate('cascade')->onDelete('restrict');
        });

        Schema::rename('reminders', 'todos');
    }
};
