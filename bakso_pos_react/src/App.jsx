import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [produk, setProduk] = useState([])
  const [keranjang, setKeranjang] = useState([])
  
  // State baru untuk Modal Pembayaran
  const [isModalBuka, setIsModalBuka] = useState(false)
  const [uangBayar, setUangBayar] = useState('')

  const fetchProduk = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/produk')
      setProduk(response.data.data) 
    } catch (error) {
      console.error('Ada masalah saat mengambil data:', error)
    }
  }

  useEffect(() => {
    fetchProduk()
  }, [])

  const tambahKeKeranjang = (produkPilihan) => {
    const itemSudahAda = keranjang.find(item => item.id_produk === produkPilihan.id_produk)
    if (itemSudahAda) {
      setKeranjang(keranjang.map(item => 
        item.id_produk === produkPilihan.id_produk 
        ? { ...item, jumlah: item.jumlah + 1 } 
        : item
      ))
    } else {
      setKeranjang([...keranjang, { ...produkPilihan, jumlah: 1 }])
    }
  }

  const kurangiDariKeranjang = (id_produk) => {
    const itemAda = keranjang.find(item => item.id_produk === id_produk)
    if (itemAda.jumlah === 1) {
      setKeranjang(keranjang.filter(item => item.id_produk !== id_produk))
    } else {
      setKeranjang(keranjang.map(item => 
        item.id_produk === id_produk 
        ? { ...item, jumlah: item.jumlah - 1 } 
        : item
      ))
    }
  }

  const totalHarga = keranjang.reduce((total, item) => total + (item.harga * item.jumlah), 0)
  
  // Kalkulasi kembalian secara otomatis
  const kembalian = uangBayar ? parseInt(uangBayar) - totalHarga : 0

  // Fungsi untuk memproses transaksi ke Laravel
  const prosesPembayaran = async () => {
    if (uangBayar < totalHarga) {
      alert('Uang yang dibayarkan kurang dari total tagihan!')
      return
    }

    try {
      // Menyiapkan format data yang diminta oleh backend Laravel
      const payload = {
        total_harga: totalHarga,
        uang_bayar: parseInt(uangBayar),
        kembalian: kembalian,
        items: keranjang.map(item => ({
          id_produk: item.id_produk,
          jumlah: item.jumlah,
          harga_satuan: parseInt(item.harga),
          subtotal: item.harga * item.jumlah
        }))
      }

      // Tembak API POST ke Laravel
      await axios.post('http://127.0.0.1:8000/api/transaksi', payload)
      
      // Jika sukses, reset semuanya
      alert('Transaksi Berhasil Disimpan! 🎉')
      setKeranjang([]) // Kosongkan keranjang
      setIsModalBuka(false) // Tutup modal
      setUangBayar('') // Kosongkan input uang
      fetchProduk() // Refresh katalog agar sisa stok terbaru tampil otomatis
      
    } catch (error) {
      console.error('Error saat transaksi:', error)
      alert('Gagal memproses transaksi. Cek console untuk detailnya.')
    }
  }

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden relative">
      
      {/* KOLOM KIRI: Area Katalog Produk */}
      <div className="w-2/3 p-6 flex flex-col h-full">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 border-b-2 border-blue-200 pb-2 shrink-0">
          Baksopos - Kasir
        </h1>

        <div className="flex-1 min-h-0 overflow-y-auto pr-2 pb-6">
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-5">
            {produk.map((item) => (
              <div key={item.id_produk} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 flex flex-col overflow-hidden">
                <div className="h-40 bg-gray-200 relative shrink-0">
                  <img 
                    src={`http://127.0.0.1:8000/img/${item.foto_produk}`} 
                    alt={item.nama_produk}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=Foto+Kosong' }}
                  />
                  <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md">
                    Stok: {item.stok}
                  </div>
                </div>

                <div className="p-4 flex flex-col flex-1 gap-3">
                  <h3 className="font-bold text-gray-800 text-lg leading-tight">{item.nama_produk}</h3>
                  <div className="mt-auto flex justify-between items-center pt-2">
                    <span className="font-extrabold text-blue-600 text-lg">
                      Rp {parseInt(item.harga).toLocaleString('id-ID')}
                    </span>
                    <button 
                      onClick={() => tambahKeKeranjang(item)}
                      className="bg-blue-50 text-blue-600 px-3 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      + Tambah
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KOLOM KANAN: Area Keranjang Belanja */}
      <div className="w-1/3 bg-white shadow-2xl flex flex-col z-10 border-l border-gray-200 h-full">
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Keranjang</h2>
            <p className="text-sm text-gray-500">Pesanan saat ini</p>
          </div>
          <span className="bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full text-sm">
            {keranjang.reduce((total, item) => total + item.jumlah, 0)} Item
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-6 min-h-0">
          {keranjang.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <span className="text-6xl mb-4">🛒</span>
              <p className="text-lg">Belum ada pesanan</p>
            </div>
          ) : (
            <ul className="space-y-5">
              {keranjang.map((item, index) => (
                <li key={index} className="flex justify-between items-center pb-4 border-b border-gray-100">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-800">{item.nama_produk}</h4>
                    <p className="text-sm text-gray-500">Rp {parseInt(item.harga).toLocaleString('id-ID')}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-gray-100 rounded-lg">
                      <button onClick={() => kurangiDariKeranjang(item.id_produk)} className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white rounded-l-lg transition-colors font-bold">−</button>
                      <span className="w-8 text-center font-bold text-gray-800">{item.jumlah}</span>
                      <button onClick={() => tambahKeKeranjang(item)} className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white rounded-r-lg transition-colors font-bold">+</button>
                    </div>
                    <div className="w-24 text-right font-black text-gray-800">
                      Rp {(item.harga * item.jumlah).toLocaleString('id-ID')}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-200 shrink-0">
          <div className="flex justify-between items-center mb-6">
            <span className="text-gray-600 font-bold text-lg">Total</span>
            <span className="text-3xl font-black text-blue-700">Rp {totalHarga.toLocaleString('id-ID')}</span>
          </div>
          <button 
            onClick={() => setIsModalBuka(true)} // Memicu modal terbuka
            className={`w-full py-4 rounded-xl text-white font-bold text-xl transition-all shadow-lg ${
              keranjang.length > 0 ? 'bg-blue-600 hover:bg-blue-700 transform hover:-translate-y-1' : 'bg-gray-400 cursor-not-allowed'
            }`}
            disabled={keranjang.length === 0}
          >
            Bayar
          </button>
        </div>
      </div>

      {/* POP-UP (MODAL) PEMBAYARAN */}
      {isModalBuka && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-2xl shadow-2xl w-[400px]">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">Proses Pembayaran</h2>
            
            <div className="mb-4">
              <p className="text-gray-500 text-sm mb-1">Total Tagihan</p>
              <p className="text-3xl font-black text-blue-600">Rp {totalHarga.toLocaleString('id-ID')}</p>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">Uang dari Pelanggan (Rp)</label>
              <input 
                type="number" 
                value={uangBayar}
                onChange={(e) => setUangBayar(e.target.value)}
                placeholder="Masukkan nominal..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-bold text-gray-800"
                autoFocus
              />
            </div>

            <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-gray-500 text-sm mb-1">Kembalian</p>
              <p className={`text-2xl font-bold ${kembalian < 0 ? 'text-red-500' : 'text-green-600'}`}>
                Rp {kembalian.toLocaleString('id-ID')}
              </p>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setIsModalBuka(false)}
                className="flex-1 py-3 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
              <button 
                onClick={prosesPembayaran}
                className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
              >
                Konfirmasi
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default App