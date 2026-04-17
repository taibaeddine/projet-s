<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\RoadmapController;
use App\Http\Controllers\StepController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', fn (\Illuminate\Http\Request $request) => $request->user());

    Route::get('/roadmaps', [RoadmapController::class, 'index']);
    Route::post('/roadmaps', [RoadmapController::class, 'store']);
    Route::get('/roadmaps/{roadmap}', [RoadmapController::class, 'show']);
    Route::patch('/roadmaps/{roadmap}/steps/{step}', [StepController::class, 'update']);
});
