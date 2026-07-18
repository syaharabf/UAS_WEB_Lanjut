<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Transaksi;
use App\Models\DetailTransaksi;
use Illuminate\Support\Facades\DB; // Wajib di-import untuk fitur DB Transaction

class TransaksiController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validasi data yang dikirim dari React
        $request->validate([
            'uang_bayar' => 'required|numeric',
            'items' => 'required|array', // items berisi daftar produk yang dibeli
            'items.*.id_produk' => 'required|integer',
            'items.*.jumlah' => 'required|integer',
            'items.*.harga_satuan' => 'required|numeric',
        ]);

        // Mulai proses transaksi ke database
        DB::beginTransaction();

        try {
            $total_harga = 0;
            
            // 2. Hitung total harga dari semua item yang dibeli
            foreach ($request->items as $item) {
                $total_harga += $item['jumlah'] * $item['harga_satuan'];
            }

            // 3. Hitung uang kembalian
            $uang_kembali = $request->uang_bayar - $total_harga;

            // Jika uang bayar kurang, tolak transaksi
            if ($uang_kembali < 0) {
                return response()->json([
                    'success' => false, 
                    'message' => 'Uang bayar tidak mencukupi'
                ], 400);
            }

            // 4. Buat Nomor Invoice Otomatis (Format: INV-TahunBulanTanggal-Waktu)
            $invoice = 'INV-' . date('Ymd') . '-' . time();

            // 5. Simpan ke tabel `transaksi` (Header)
            $transaksi = Transaksi::create([
                'nomor_invoice' => $invoice,
                'total_harga'   => $total_harga,
                'uang_bayar'    => $request->uang_bayar,
                'uang_kembali'  => $uang_kembali,
            ]);

            // 6. Simpan ke tabel `detail_transaksi` DAN Kurangi Stok Produk
foreach ($request->items as $item) {
    // A. Simpan detail item yang dibeli
    DetailTransaksi::create([
        'id_transaksi' => $transaksi->id_transaksi,
        'id_produk'    => $item['id_produk'],
        'jumlah'       => $item['jumlah'],
        'harga_satuan' => $item['harga_satuan'],
        'subtotal'     => $item['jumlah'] * $item['harga_satuan'],
    ]);

    // B. Ambil data produk berdasarkan id, lalu kurangi kolom 'stok'-nya
    // Perintah 'decrement' akan otomatis mengurangi nilai stok sesuai dengan jumlah beli
    \App\Models\Produk::where('id_produk', $item['id_produk'])->decrement('stok', $item['jumlah']);
}

            // Jika semua berhasil, simpan permanen ke database
            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Transaksi berhasil disimpan',
                'data'    => $transaksi
            ], 201);

        } catch (\Exception $e) {
            // Jika ada error, batalkan semua proses simpan
            DB::rollBack();
            
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan sistem: ' . $e->getMessage()
            ], 500);
        }
    }
}