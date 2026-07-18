<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\ProdukController;
use App\Http\Controllers\API\TransaksiController; 

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// (Biasanya ada route bawaan untuk user, biarkan saja jika ada)
Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Ini adalah route untuk produk kita
Route::get('/produk', [ProdukController::class, 'index']);

// Endpoint untuk menyimpan transaksi (POST)
Route::post('/transaksi', [TransaksiController::class, 'store']);