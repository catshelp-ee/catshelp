<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\UserController;
use App\Http\Controllers\Api\V1\AnimalController;
use App\Http\Controllers\Api\V1\FosterHomeController;

Route::prefix('')->group(function () {
    Route::post('/auth/login-google', [AuthController::class, 'loginGoogle']);
    Route::post('/animals/find', [AnimalController::class, 'findAnimal']);

    Route::middleware('auth.jwt')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/users', [UserController::class, 'index']);
        Route::get('/users/{id}', [UserController::class, 'show']);
        Route::get('/users/{id}/animals', [UserController::class, 'getUserAnimals']);
        Route::get('/users/{id}/todos', [UserController::class, 'getUserTodos']);

        Route::get('/animals', [AnimalController::class, 'index']);
        Route::get('/animals/{id}/profile', [AnimalController::class, 'show']);
        Route::get('/animals/{id}/profile-image', [AnimalController::class, 'profileImage']);
        Route::get('/animals/{id}/todos', [AnimalController::class, 'todos']);
        Route::put('/animals/todos/{id}', [AnimalController::class, 'updateTodo']);
        Route::put('/animals/{id}', [AnimalController::class, 'update']);

        Route::get('/fosterhomes', [FosterHomeController::class, 'index']);

        Route::put('/rescues/{id}', [AnimalRescueController::class, 'update']); 

    });
});