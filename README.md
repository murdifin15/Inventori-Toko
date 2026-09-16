# Sistem Manajemen Inventori Toko

[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0%2B-646CFF.svg)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-000000.svg)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57.svg)](https://www.sqlite.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Aplikasi web internal untuk manajemen inventori toko skala kecil hingga menengah. Dirancang dengan antarmuka modern bertema *Dark Glassmorphism* untuk membantu pemilik toko mengelola stok barang, melacak pergerakan aset, dan memantau transaksi secara digital, cepat, dan akurat.

---

## Ringkasan Proyek

Pengelolaan stok secara manual rentan terhadap selisih pencatatan barang, keterlambatan pengadaan ulang (*restock*), dan kesulitan dalam merekapitulasi nilai total aset toko.

**Sistem Manajemen Inventori Toko** menyediakan platform terintegrasi untuk:
1. Memantau ringkasan performa dan indikator utama inventori (*KPI*) secara langsung.
2. Mengelola basis data katalog barang lengkap dengan klasifikasi kategori, satuan, dan penentuan ambang batas minimum.
3. Mencatat arus barang masuk (*IN*) dari pemasok dan barang keluar (*OUT*) untuk penjualan atau pemakaian internal.
4. Mencegah kehabisan stok melalui widget peringatan otomatis (*Low Stock Alert*).

---

## Fitur Utama

- **Dashboard dan Ringkasan KPI**: Visualisasi metrik total SKU, valuasi aset harga beli dan jual, indikator barang menipis, serta volume pergerakan bulanan.
- **Katalog Master Inventori**: Operasi CRUD (Create, Read, Update, Delete) data barang dengan fitur pencarian instan dan penyaringan berdasarkan kategori atau status stok.
- **Manajemen Barang Masuk**: Pencatatan restock barang disertai data pemasok (supplier), jumlah unit, tanggal penerimaan, dan nomor faktur.
- **Manajemen Barang Keluar**: Pencatatan pengeluaran barang dengan verifikasi ketersediaan stok dan klasifikasi alasan (Penjualan, Barang Rusak, atau Kebutuhan Toko).
- **Log Riwayat Transaksi**: Audit trail transaksi dengan filter rentang tanggal, jenis mutasi, serta fungsionalitas ekspor ke format CSV.
- **Peringatan Stok Kritis (Low Stock Alert)**: Notifikasi visual otomatis untuk produk yang jumlah stoknya berada di bawah batas safety stock.
- **Grafik Analisis Tren**: Visualisasi grafik interaktif tren perbandingan barang masuk vs keluar menggunakan pustaka Recharts.

---

## Teknologi dan Dependensi

### Frontend
- **Framework UI**: React 19
- **Build Tool**: Vite 8
- **Visualisasi Data**: Recharts
- **Ikon Antarmuka**: Lucide React
- **Gaya Desain**: Vanilla CSS (Desain Sistem Dark Glassmorphism, CSS Variables)

### Backend
- **Lingkungan Eksekusi**: Node.js
- **Framework Web Server**: Express.js
- **Basis Data**: SQLite3
- **Middleware**: CORS

---

## Struktur Direktori Repositori

```text
Inventori-Toko/
├── Backend/
│   ├── db.js                     # Konfigurasi koneksi SQLite, inisialisasi tabel, & data awal (seeder)
│   ├── inventory.db              # Berkas basis data lokal SQLite (dibuat otomatis saat runtime)
│   ├── package.json              # Daftar dependensi modul backend (Express, SQLite3, CORS)
│   └── server.js                 # Server REST API Express: rute produk, transaksi, & dashboard
│
├── Frontend/
│   ├── public/                   # Aset statis publik
│   ├── src/
│   │   ├── App.css               # Gaya tampilan komponen, tabel data, modal, dan formulir
│   │   ├── App.jsx               # Komponen root: navigasi tab, state management, & handler aksi
│   │   ├── index.css             # Definisi token desain, CSS variables, dan tema Glassmorphism
│   │   └── main.jsx              # Titik masuk eksekusi React DOM
│   ├── index.html                # Berkas HTML utama
│   └── package.json              # Konfigurasi dependensi JavaScript frontend (React, Recharts, Lucide)
│
├── LICENSE                       # Berkas lisensi resmi MIT (Hak Cipta Murdifin)
├── PRD.md                        # Dokumen Persyaratan Produk (Product Requirements Document)
├── StyleGuide.md                 # Pedoman standar desain antarmuka, tipografi, dan palet warna
├── Tasks.md                      # Daftar tugas pengembangan, checklist fitur, dan peta jalan
└── README.md                     # Dokumentasi teknis proyek
```

### Penjelasan Komponen Utama

| Modul / Berkas | Peran dan Tanggung Jawab |
| :--- | :--- |
| `Backend/server.js` | Mengelola seluruh endpoint RESTful API untuk operasi CRUD produk, pencatatan mutasi stok barang masuk/keluar, dan kalkulasi agregasi statistik dashboard. |
| `Backend/db.js` | Menginisialisasi skema tabel `products` dan `transactions` pada SQLite serta menyematkan data awal (*seed data*) secara otomatis saat server pertama kali dijalankan. |
| `Frontend/src/App.jsx` | Mengontrol antarmuka pengguna berbasis tab modular (Dashboard, Master Barang, Barang Masuk, Barang Keluar, Riwayat Transaksi), sinkronisasi data API, dan penanganan modal interaktif. |
| `Frontend/src/index.css` | Mengimplementasikan desain sistem *Dark Glassmorphism* dengan lapisan latar belakang `rgba(30, 41, 59, 0.7)`, efek *backdrop blur*, dan variabel warna status stok. |
| `Dokumentasi (PRD/StyleGuide/Tasks)` | Menyediakan rincian arsitektur fungsional, panduan token desain, dan pelacakan progres pengembangan aplikasi. |

---

## Panduan Instalasi dan Menjalankan

### Prasyarat Sistem
- **Node.js** versi 18.0 atau lebih baru
- **npm** versi 8.0 atau lebih baru

### 1. Kloning Repositori
```bash
git clone https://github.com/murdifin15/Inventori-Toko.git
cd Inventori-Toko
```

### 2. Menjalankan Backend (Server REST API)
Buka terminal dan masuk ke direktori `Backend`:
```bash
cd Backend
npm install
npm run dev
```
- Server REST API berjalan di: `http://localhost:5000`
- Basis data SQLite (`inventory.db`) akan diinisialisasi secara otomatis.

### 3. Menjalankan Frontend (Aplikasi Web)
Buka terminal baru dan masuk ke direktori `Frontend`:
```bash
cd Frontend
npm install
npm run dev
```
- Buka peramban dan navigasikan ke alamat: `http://localhost:5173`

---

## Daftar Endpoint REST API

### Produk (Products)
| Metode | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/products` | Mengambil seluruh daftar produk (mendukung parameter `search`, `category`, `status`) |
| `GET` | `/api/products/:id` | Mengambil data detail satu produk berdasarkan ID |
| `POST` | `/api/products` | Menambahkan produk baru ke katalog inventori |
| `PUT` | `/api/products/:id` | Memperbarui informasi data produk yang sudah ada |
| `DELETE` | `/api/products/:id` | Menghapus data produk dari inventori |
| `GET` | `/api/categories` | Mengambil daftar kategori produk yang tersedia |

### Transaksi Mutasi Stok (Transactions)
| Metode | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/transactions` | Mengambil riwayat transaksi (mendukung filter `startDate`, `endDate`, `type`, `productId`) |
| `POST` | `/api/transactions` | Mencatat transaksi mutasi stok baru (`IN` / `OUT`) |

### Dashboard dan Metrik (Dashboard)
| Metode | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/dashboard/stats` | Mengambil data agregasi statistik KPI: total SKU, nilai aset, stok kritis, dan transaksi terkini |

---

## Skema Basis Data

### Tabel `products`
| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `INTEGER PK` | Kunci utama (Primary Key) dengan auto-increment |
| `sku` | `TEXT UNIQUE` | Kode unik pengenal produk (Stock Keeping Unit) |
| `name` | `TEXT` | Nama lengkap produk |
| `category` | `TEXT` | Kategori produk (Sembako, Minuman, Kebersihan, dll.) |
| `unit` | `TEXT` | Satuan takaran produk (Pcs, Box, Kg, Dus) |
| `current_stock` | `INTEGER` | Kuantitas stok aktif saat ini |
| `minimum_stock` | `INTEGER` | Ambang batas kuantitas stok minimum (safety stock) |
| `buy_price` | `REAL` | Harga modal / beli per satuan unit |
| `sell_price` | `REAL` | Harga jual eceran per satuan unit |
| `location` | `TEXT` | Lokasi penempatan rak atau gudang |
| `created_at` | `DATETIME` | Stempel waktu pembuatan data |
| `updated_at` | `DATETIME` | Stempel waktu pembaruan data terakhir |

### Tabel `transactions`
| Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `INTEGER PK` | Kunci utama (Primary Key) dengan auto-increment |
| `product_id` | `INTEGER FK` | Kunci asing (Foreign Key) yang merujuk ke `products.id` |
| `type` | `TEXT` | Jenis transaksi: `'IN'` (Barang Masuk) atau `'OUT'` (Barang Keluar) |
| `quantity` | `INTEGER` | Jumlah kuantitas unit yang dimutasi |
| `date` | `TEXT` | Tanggal terjadinya transaksi |
| `reason_or_supplier` | `TEXT` | Nama pemasok (untuk IN) atau alasan pengeluaran (untuk OUT) |
| `unit_price` | `REAL` | Nilai harga per unit pada saat transaksi berlangsung |
| `notes` | `TEXT` | Catatan opsional atau nomor faktur referensi |
| `created_at` | `DATETIME` | Stempel waktu pencatatan log transaksi |

---

## Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE) - Hak Cipta (c) 2026 **Murdifin**.
