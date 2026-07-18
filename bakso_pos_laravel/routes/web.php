<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

Route::get('/', function () {
    // Mengambil data bakso yang statusnya 'Tersedia'
    $produk = DB::table('produk')->where('status', 'Tersedia')->get();
    
    // Mengirim data tersebut ke halaman depan (welcome)
    return view('welcome', ['produk' => $produk]);
});