<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Produk extends Model
{
    // Beritahu Laravel untuk menggunakan tabel 'produk'
    protected $table = 'produk';

    // (Opsional) Jika kamu tidak menggunakan kolom created_at & updated_at di tabelmu, tambahkan ini:
    public $timestamps = false;
}