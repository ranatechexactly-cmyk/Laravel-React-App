<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserManageController;
use App\Http\Controllers\AuthManageController;
use App\Http\Controllers\CsvManageController;

/** Auth Management */
Route::post('/login', [AuthManageController::class, 'login']);
Route::post('/register', [AuthManageController::class, 'register']);
Route::post('/forgot-password', [AuthManageController::class, 'forgotPassword']);

Route::middleware('auth:sanctum')->group(function () {
    
    /** Auth Management */
    Route::get('logout', [AuthManageController::class, 'logout']);
   
    /** User Management */
    Route::get('/users', [UserManageController::class, 'index']);
    Route::post('/users/add', [UserManageController::class, 'store']);
    Route::delete('/users/{id}', [UserManageController::class, 'destroy']);
    Route::get('/users/{id}', [UserManageController::class, 'show']);
    Route::put('/users/{id}', [UserManageController::class, 'update']);

    /** User Profile Image Add */
    Route::post('/users/{id}/profile-image', [UserManageController::class, 'updateProfileImage']);

    /** Admin */
    Route::get('/is-admin', [UserManageController::class, 'isAdmin']);

    /** CSV Management */
    Route::get('/export-csv', [CsvManageController::class, 'export']);
});