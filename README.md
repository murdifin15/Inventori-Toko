# 📦 Sistem Manajemen Inventori Toko

Aplikasi web internal untuk manajemen inventori toko skala kecil hingga menengah. Dibangun dengan tampilan modern **Glassmorphism Dark Mode** untuk membantu pemilik toko mengelola stok barang secara digital, cepat, dan akurat.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---|---|
| 📊 **Dashboard & KPI** | Ringkasan real-time: Total SKU, Nilai Aset (Beli & Jual), Stok Menipis, Pergerakan Barang bulan ini |
| 🏪 **Master Inventori** | CRUD lengkap data barang dengan pencarian & filter SKU, kategori, dan status stok |
| 📥 **Barang Masuk** | Pencatatan restock dengan info supplier, qty, tanggal, dan nomor faktur |
| 📤 **Barang Keluar** | Pencatatan pengeluaran stok dengan alasan (Penjualan / Rusak / Pemakaian Toko) & validasi stok |
| 📋 **Riwayat Transaksi** | Audit log lengkap dengan filter rentang tanggal, jenis transaksi, dan export CSV |
| ⚠️ **Low Stock Alert** | Widget otomatis menampilkan barang yang stoknya di bawah batas minimum |
| 📈 **Grafik Pergerakan** | Visualisasi tren barang masuk vs keluar (harian/mingguan) menggunakan Recharts |

---

## 🛠️ Tech Stack

### Frontend
- **React 19** + **Vite 8** — Framework UI modern & build tool super cepat
- **Recharts** — Library visualisasi data & grafik interaktif
- **Lucide React** — Ikon modern & konsisten
- **Vanilla CSS** — Glassmorphism custom dengan CSS Variables & animasi halus

### Backend
- **Node.js** + **Express.js** — REST API server
- **SQLite3** (via `sqlite3` npm) — Database lokal ringan, tanpa konfigurasi server
- **CORS** — Koneksi lintas origin antara Frontend & Backend

---

## 🗂️ Struktur Proyek

```
Inventori-Toko/
├── Backend/
│   ├── server.js          # Express REST API server & semua routes
│   ├── db.js              # Koneksi & inisialisasi SQLite + seed data
│   ├── inventory.db       # File database SQLite (auto-generated)
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── App.jsx        # Root component & routing halaman
│   │   ├── App.css        # Stylesheet utama & komponen
│   │   ├── index.css      # Design tokens, CSS variables, glassmorphism base
│   │   └── main.jsx       # Entry point React
│   ├── public/
│   ├── index.html
│   └── package.json
├── PRD.md                 # Product Requirement Document
├── StyleGuide.md          # Design System & Style Guide
├── Tasks.md               # Roadmap & checklist pengerjaan MVP
└── README.md
```

---

## 🚀 Cara Menjalankan (Development)

### Prasyarat
- **Node.js** versi 18 atau lebih baru
- **npm** versi 8 atau lebih baru

### 1. Clone Repository
```bash
git clone https://github.com/murdifin15/Inventori-Toko.git
cd Inventori-Toko
```

### 2. Jalankan Backend
```bash
cd Backend
npm install
npm run dev
```
> Server berjalan di: `http://localhost:5000`
> Database SQLite (`inventory.db`) akan dibuat otomatis beserta **data contoh** saat pertama dijalankan.

### 3. Jalankan Frontend
Buka terminal baru:
```bash
cd Frontend
npm install
npm run dev
```
> Aplikasi berjalan di: `http://localhost:5173`

---

## 🌐 API Endpoints

### Products
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/products` | Ambil semua produk (support query: `search`, `category`, `status`) |
| `GET` | `/api/products/:id` | Ambil detail satu produk |
| `POST` | `/api/products` | Tambah produk baru |
| `PUT` | `/api/products/:id` | Update data produk |
| `DELETE` | `/api/products/:id` | Hapus produk |
| `GET` | `/api/categories` | Ambil daftar kategori unik |

### Transactions
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/transactions` | Ambil riwayat transaksi (support filter: `startDate`, `endDate`, `type`, `productId`) |
| `POST` | `/api/transactions` | Catat transaksi baru (IN / OUT) |

### Dashboard
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/dashboard/stats` | Ambil statistik KPI: total SKU, nilai aset, low stock, top selling, transaksi terbaru |

---

## 🗃️ Skema Database

### Tabel `products`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | INTEGER PK | Auto increment |
| `sku` | TEXT UNIQUE | Kode unik barang |
| `name` | TEXT | Nama barang |
| `category` | TEXT | Kategori (Sembako, Minuman, dll.) |
| `unit` | TEXT | Satuan (Pcs, Box, Kg, dll.) |
| `current_stock` | INTEGER | Stok saat ini |
| `minimum_stock` | INTEGER | Batas minimum stok (safety stock) |
| `buy_price` | REAL | Harga beli / modal per unit |
| `sell_price` | REAL | Harga jual per unit |
| `location` | TEXT | Lokasi rak / gudang |
| `created_at` | DATETIME | Waktu data dibuat |
| `updated_at` | DATETIME | Waktu data terakhir diperbarui |

### Tabel `transactions`
| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | INTEGER PK | Auto increment |
| `product_id` | INTEGER FK | Referensi ke `products.id` |
| `type` | TEXT | `'IN'` (masuk) atau `'OUT'` (keluar) |
| `quantity` | INTEGER | Jumlah barang yang bergerak |
| `date` | TEXT | Tanggal transaksi |
| `reason_or_supplier` | TEXT | Supplier (IN) / Alasan (OUT) |
| `unit_price` | REAL | Harga per unit saat transaksi |
| `notes` | TEXT | Catatan tambahan / nomor faktur |
| `created_at` | DATETIME | Waktu log dibuat |

---

## 🎨 Design System

Aplikasi menggunakan desain **Glassmorphism Dark Mode** dengan palet warna:

- 🌑 **Background**: `#0F172A` (Slate 900)
- 🪟 **Card Surface**: `rgba(30, 41, 59, 0.7)` + `backdrop-filter: blur(12px)`
- 💜 **Primary Accent**: `#6366F1` (Indigo 500)
- 🩵 **Secondary Accent**: `#14B8A6` (Teal 500)
- ✅ **Stok Aman**: `#10B981` (Emerald)
- ⚠️ **Stok Menipis**: `#F59E0B` (Amber)
- 🔴 **Stok Habis**: `#F43F5E` (Rose)

Font: **Plus Jakarta Sans** / **Inter** — Monospace SKU: **JetBrains Mono**

> Lihat [StyleGuide.md](./StyleGuide.md) untuk dokumentasi design system lengkap.

---

## 📋 Roadmap MVP

- [x] **Phase 1** — Environment & Project Setup
- [ ] **Phase 2** — Backend REST API Development
- [ ] **Phase 3** — Frontend Master Inventory (Data Table & CRUD)
- [ ] **Phase 4** — Stock Movement (Barang Masuk & Keluar)
- [ ] **Phase 5** — Dashboard Analytics & Export CSV

> Lihat [Tasks.md](./Tasks.md) untuk checklist detail per task.

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan internal. Hak cipta © 2026.
