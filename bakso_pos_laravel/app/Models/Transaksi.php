<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transaksi extends Model
{
    protected $table = 'transaksi';
    protected $primaryKey = 'id_transaksi'; // Beritahu Laravel kalau primary key-nya bukan 'id'
    protected $fillable = ['nomor_invoice', 'total_harga', 'uang_bayar', 'uang_kembali'];
}

