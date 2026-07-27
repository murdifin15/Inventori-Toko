# Tasks & MVP Scope Roadmap
## Sistem Manajemen Inventori Toko

Roadmap pengerjaan proyek sistem inventori toko ini terbagi menjadi 5 Fase MVP (Minimum Viable Product).

---

## 📋 Checklist MVP Scope

### Phase 1: Environment & Project Setup
- [ ] **Task 1.1**: Inisialisasi folder project Backend (Node.js + Express) & Instalasi Dependencies (`express`, `sqlite3` / `better-sqlite3`, `cors`, `dotenv`).
- [ ] **Task 1.2**: Inisialisasi folder project Frontend (Vite + React) & Instalasi Dependencies (`lucide-react`, `recharts` / `chart.js`, `clsx`, `tailwind` / `custom CSS`).
- [ ] **Task 1.3**: Konfigurasi Database SQLite (`inventory.db`) dan pembuatan skema tabel `products` dan `transactions`.
- [ ] **Task 1.4**: Setup Design Tokens, CSS Variables, dan Glassmorphism Base Styles di `Frontend/src/index.css`.

---

### Phase 2: Backend REST API Development
- [ ] **Task 2.1**: Buat Endpoint CRUD Produk (`GET /api/products`, `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`).
- [ ] **Task 2.2**: Buat Endpoint Transaksi Barang Masuk & Keluar (`POST /api/transactions/in`, `POST /api/transactions/out`).
- [ ] **Task 2.3**: Buat Endpoint Log Riwayat Transaksi (`GET /api/transactions`) dengan dukungan filter tanggal & jenis.
- [ ] **Task 2.4**: Buat Endpoint Dashboard Analytics (`GET /api/dashboard/stats`) untuk menghitung total SKU, total nilai inventori, jumlah barang menipis, dan statistik pergerakan barang.

---

### Phase 3: Frontend Master Inventory (Pendataan Barang)
- [ ] **Task 3.1**: Buat komponen Layout Utama (Sidebar Navigasi, Top Bar Header, Responsive Container).
- [ ] **Task 3.2**: Buat Halaman Inventori & Data Table (Pencarian SKU/Nama, Filter Kategori, Pagination, Sorting).
- [ ] **Task 3.3**: Buat Modal Form Tambah & Edit Barang (Validasi SKU Unik, Input Stok Minimal, Harga Beli/Jual, Satuan).
- [ ] **Task 3.4**: Buat Modal Konfirmasi Hapus Barang & Alert Notifikasi (Toast).

---

### Phase 4: Stock Movement (Pencatatan Barang Masuk & Keluar)
- [ ] **Task 4.1**: Buat Modal Form *Barang Masuk* (Pilih Produk, Input Qty Masuk, Supplier, Tanggal, Catatan) -> Update stok real-time.
- [ ] **Task 4.2**: Buat Modal Form *Barang Keluar* (Pilih Produk, Input Qty Keluar, Alasan Penjualan/Rusak/Toko, Catatan) -> Validasi stok tersedia & Update stok real-time.
- [ ] **Task 4.3**: Buat Halaman Riwayat Transaksi (Audit Log) dengan filter rentang tanggal (Hari ini, 7 Hari, Bulan Ini).

---

### Phase 5: Dashboard Analytics & Export Laporan
- [ ] **Task 5.1**: Buat Kartu Ringkasan KPI (Total SKU, Nilai Aset Rp, Total Menipis, Inflow/Outflow Month).
- [ ] **Task 5.2**: Buat Widget *Low Stock Alert* (Daftar barang yang stoknya di bawah batas minimal).
- [ ] **Task 5.3**: Buat Grafik Visualisasi Pergerakan Barang (Chart Barang Masuk vs Barang Keluar) & Distribusi Kategori.
- [ ] **Task 5.4**: Implementasi Fitur Ekspor Data ke CSV (Export Data Inventori & Export Laporan Transaksi).
- [ ] **Task 5.5**: Testing End-to-End, Verifikasi kalkulasi stok, dan Polish UI Glassmorphism.
