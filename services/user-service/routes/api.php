<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;

Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Route::middleware('auth:sanctum')->group(function () {
//     Route::get('/auth/profile', [AuthController::class, 'profile']);
// });
// Route::middleware('auth:sanctum')->group(function () {
//     Route::get('auth/profile', [AuthController::class, 'profile']);
// });
Route::middleware('auth:sanctum')->get('/auth/profile', [AuthController::class, 'profile']);

Route::post('/auth/refresh', [AuthController::class, 'refresh'])->middleware('auth:sanctum');
Route::put('/auth/profile', [AuthController::class, 'updateProfile'])->middleware('auth:sanctum');
Route::post('/auth/forgot-password', [AuthController::class, 'forgotPassword'])->name('password.reset');
Route::post('/auth/reset-password', [AuthController::class, 'resetPassword']);

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

