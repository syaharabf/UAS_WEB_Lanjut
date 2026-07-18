<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Katalog Menu - Bakso POS Laravel</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f9; padding: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .grid-katalog { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; }
        .card-menu { background: #fff; padding: 15px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); text-align: center; transition: transform 0.3s; }
        .card-menu:hover { transform: translateY(-5px); }
        .card-menu img { width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 12px; }
        .harga { color: #e74c3c; font-weight: bold; font-size: 1.2em; margin: 10px 0; }
        .btn-pesan { background: #3498db; color: white; border: none; padding: 10px 15px; border-radius: 5px; cursor: pointer; width: 100%; font-weight: bold; }
        .btn-pesan:hover { background: #2980b9; }
    </style>
</head>
<body>

    <div class="header">
        <h1>Katalog Menu Digital</h1>
        <p>Warung Bakso Madiun</p>
    </div>

    <div class="grid-katalog">
        <!-- Looping data dari Route Laravel -->
        @foreach($produk as $row)
        <div class="card-menu">
            <img src="{{ asset('img/' . $row->foto_produk) }}" alt="{{ $row->nama_produk }}">
            <h3>{{ $row->nama_produk }}</h3>
            <div class="harga">Rp {{ number_format($row->harga, 0, ',', '.') }}</div>
            <button class="btn-pesan">Tambah ke Pesanan</button>
        </div>
        @endforeach
    </div>

</body>
</html>