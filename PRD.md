# Product Requirement Document (PRD)
## Sistem Manajemen Inventori Toko (Internal Stock Tracker)

---

## 1. Ringkasan Produk
Aplikasi **Sistem Manajemen Inventori Toko** adalah aplikasi web internal berbasis lokal yang dirancang khusus untuk pemilik toko. Aplikasi ini membantu pemilik toko mengelola inventori barang, mengawasi tingkat stok secara *real-time*, mencatat riwayat barang masuk & keluar, dan menyajikan laporan serta visualisasi statistik persediaan barang tanpa kerumitan sistem kasir/POS atau marketplace.

---

## 2. Masalah yang Dihadapi (Problem Statement)
- **Pencatatan Manual yang Rentan Kesalahan**: Penggunaan buku atau dokumen tidak terstruktur menyebabkan ketidakakuratan data stok.
- **Kesulitan Mengetahui Stok Kritis**: Pemilik toko sering terlambat mengetahui bahwa barang hampir habis, sehingga terlambat melakukan pesanan ulang (*restock*).
- **Kurangnya Visibilitas Pergerakan Barang**: Ketidakjelasan riwayat kapan barang masuk, berapa yang keluar, dan untuk alasan apa (terjual, rusak, expired, atau penggunaan sendiri).
- **Valuasi Inventori Tidak Terukur**: Pemilik toko kesulitan memperkirakan total nilai uang yang terikat dalam stok persediaan barang saat ini.

---

## 3. Tujuan & Target Pengguna
### Target Pengguna
- Pemilik toko / Manajer gudang toko skala kecil hingga menengah.
- Digunakan secara internal di laptop/komputer toko.

### Tujuan Utama
1. Menjadikan pencatatan stok barang 100% digital, cepat, dan presisi.
2. Menyajikan *warning system* otomatis untuk stok yang menipis (*low stock alert*).
3. Memudahkan pelacakan riwayat (audit log) setiap barang masuk & keluar.
4. Menyediakan ringkasan finansial inventori (Total nilai aset persediaan berdasarkan harga beli & harga jual).

---

## 4. Ruang Lingkup & Fitur Utama (Functional Requirements)

### 4.1 Dashboard & Visualisasi Real-Time
- **Kartu Ringkasan KPI**:
  - Total SKU / Jenis Barang.
  - Total Est. Nilai Beli Inventori (Rp) & Est. Nilai Jual (Rp).
  - Jumlah Barang Status Menipis (*Low Stock Alert*).
  - Total Pergerakan Barang Masuk/Keluar bulan berjalan.
- **Widget Peringatan Stok Menipis**: Menampilkan daftar barang yang `stok_saat_ini <= stok_minimum`.
- **Grafik Tren Stock Movement**: Visualisasi grafik pergerakan stok masuk vs keluar harian/mingguan.
- **Aksi Cepat (Quick Actions)**: Shortcut untuk menambah barang baru, catat barang masuk, dan catat barang keluar.

### 4.2 Manajemen Data Barang (Master Inventory)
- **Informasi Barang**:
  - Kode SKU / Barcode (Unik).
  - Nama Barang.
  - Kategori (misal: Sembako, Minuman, Makanan, Aksesoris, dll).
  - Satuan (Pcs, Box, Pack, Dus, Kg, Liter, Unit, dll).
  - Stok Saat Ini & Stok Minimum (*Safety Stock*).
  - Harga Beli (Modal) Satuan & Harga Jual Satuan.
  - Lokasi Rak / Gudang.
  - Status Stok (*Aman*, *Menipis*, *Habis*).
- **Fitur Pengelolaan (CRUD)**:
  - Tambah data barang baru.
  - Edit informasi barang & penyesuaian stok minimum.
  - Hapus data barang (dengan konfirmasi & pencegahan jika ada riwayat transaksi).
- **Pencarian & Filter**: Filter instan berdasarkan kata kunci nama/SKU, kategori, dan status stok.

### 4.3 Pencatatan Barang Masuk (Restock / Inflow)
- Form pencatatan barang masuk:
  - Pilih Barang (Searchable Dropdown/Autocomplete).
  - Jumlah Barang Masuk (`qty`).
  - Tanggal Transaksi.
  - Supplier / Sumber Barang.
  - Harga Beli per Unit (Opsional overwrite jika ada perubahan modal).
  - Catatan / Nomor Faktur.
- **Efek Otomatis**: Menambah `stok_saat_ini` barang secara otomatis & membuat log transaksi.

### 4.4 Pencatatan Barang Keluar (Outflow / Usage / Sales)
- Form pencatatan barang keluar:
  - Pilih Barang.
  - Jumlah Barang Keluar (`qty`).
  - Tanggal Transaksi.
  - Alasan Keluar (*Penjualan*, *Barang Rusak/Expired*, *Pemakaian Sendiri/Toko*, *Lain-lain*).
  - Catatan.
- **Validasi & Efek**: Mengatur agar jumlah keluar tidak melebihi stok yang ada. Mengurangi `stok_saat_ini` barang secara otomatis & membuat log transaksi.

### 4.5 Riwayat Transaksi & Laporan (Audit Log & Reports)
- **Tabel Log Transaksi**: Mencatat *timestamp*, jenis (Masuk/Keluar), SKU, Nama Barang, Jumlah Qty, Alasan/Supplier, dan Catatan.
- **Filter Laporan**: Filter berdasarkan Rentang Tanggal, Jenis Transaksi, dan Kategori.
- **Export Data**: Ekspor laporan riwayat transaksi dan master data barang ke format CSV.

---

## 5. Persyaratan Non-Fungsional (Non-Functional Requirements)

### 5.1 Kecepatan & Responsivitas
- Waktu muat halaman & respons pencarian < 300ms.
- Tampilan responsif & optimal di perangkat desktop/laptop maupun tablet/smartphone toko.

### 5.2 Keamanan & Penyimpanan Data
- Penyimpanan data lokal yang aman menggunakan SQLite Database di lingkungan Node.js Express Backend.
- Data tidak hilang saat aplikasi ditutup atau komputer dimatikan.

### 5.3 Kemudahan Penggunaan (Usability)
- Tampilan antarmuka modern, intuitif, berestetika tinggi (clean typography & glassmorphism).
- Bebas dari alur kasir/POS yang rumit (fokus murni pada manajemen persediaan).

---

## 6. Model Data (Entity Relationship & Schemas)

### Entity: `Products`
- `id` (INTEGER, Primary Key, Auto Increment)
- `sku` (TEXT, Unique, Required)
- `name` (TEXT, Required)
- `category` (TEXT, Required)
- `unit` (TEXT, Required)
- `current_stock` (INTEGER, Default 0)
- `minimum_stock` (INTEGER, Default 5)
- `buy_price` (REAL, Default 0)
- `sell_price` (REAL, Default 0)
- `location` (TEXT)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

### Entity: `Transactions`
- `id` (INTEGER, Primary Key, Auto Increment)
- `product_id` (INTEGER, Foreign Key -> Products.id)
- `type` (TEXT: 'IN' | 'OUT')
- `quantity` (INTEGER, Required)
- `date` (DATE, Required)
- `reason_or_supplier` (TEXT)
- `unit_price` (REAL)
- `notes` (TEXT)
- `created_at` (DATETIME)
