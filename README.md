<img width="1366" height="768" alt="Screenshot from 2026-07-18 08-27-21" src="https://github.com/user-attachments/assets/fab9016a-c9fb-42d0-add3-2d7419d498b9" />
# Baksopos - Sistem Kasir Berbasis Web Modern

Baksopos adalah aplikasi kasir (Point of Sale) berbasis web yang dirancang untuk mempercepat alur transaksi dan mempermudah pengelolaan pesanan. Proyek ini dibangun menggunakan arsitektur Full-Stack yang memisahkan sisi antarmuka (Frontend) dan pengolahan data (Backend) melalui RESTful API.

### 1. Bahasa Pemrograman yang Digunakan
* JavaScript
* PHP
* HTML
* CSS

### 2. Framework, Library, API, dkk yang Digunakan
* **Frontend:** React.js, Tailwind CSS (untuk styling UI), Axios (untuk HTTP Requests).
* **Backend:** Laravel (PHP Framework), RESTful API.
* **Database:** MySQL.

### 3. Fungsi dan Fitur Proyek yang Dibangun
* **Katalog Produk Real-Time:** Menampilkan daftar menu dan sisa stok secara langsung dari database.
* **Keranjang Belanja Reaktif (Cart):** Pengguna dapat menambah, mengurangi, dan menghapus item pesanan secara dinamis.
* **Kalkulasi Otomatis:** Menghitung subtotal, total harga, dan uang kembalian pelanggan seketika tanpa perlu *reload* halaman.
* **Checkout Terintegrasi:** Mengirim payload data transaksi (detail item, total harga, pembayaran) ke backend Laravel untuk disimpan ke dalam database secara permanen.

### 4. Kelebihan Proyek yang Dibangun
* **UI/UX Profesional & Responsif:** Menerapkan tata letak dua kolom standar kasir profesional yang mempercepat proses navigasi kasir.
* **Performa Cepat:** Menggunakan pendekatan *Single Page Application* (SPA) pada React sehingga interaksi pengguna sangat gesit.
* **State Management yang Rapi:** Terhindar dari error perhitungan berkat manajemen state yang baik saat memanipulasi data di keranjang belanja.

### 5. Kekurangan Proyek yang Dibangun (Bug/Warning)
* Saat ini sistem masih berfokus pada layar kasir utama dan belum memiliki Halaman Admin/Dashboard untuk melakukan manajemen produk (CRUD).
* Belum dilengkapi dengan fitur untuk mencetak struk transaksi dalam bentuk PDF.

### 6. Video/Foto Dokumentasi Proyek Lainnya
* **Tampilan Katalog dan Keranjang:** [<img width="1366" height="768" alt="Screenshot from 2026-07-18 08-27-21" src="https://github.com/user-attachments/assets/f8a5d249-abba-4ede-84e7-462e06ec8a76" />
]
* **Demo Transaksi Berhasil:** [<img width="1366" height="768" alt="Screenshot from 2026-07-18 08-28-10" src="https://github.com/user-attachments/assets/e17ece49-e5aa-45d2-9c1b-22126709efda" />
]
