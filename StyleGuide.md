# Design Style Guide
## Sistem Manajemen Inventori Toko (Modern Glassmorphism & Sleek UI)

Dokumen ini menjelaskan panduan desain antarmuka (UI), prinsip estetika, skema warna, tipografi, serta standar komponen untuk aplikasi **Sistem Manajemen Inventori Toko**.

---

## 1. Filosofi Desain (Design Philosophy)

- **Sleek & Premium**: Tampilan terasa profesional, bernilai tinggi, dan bersih (*clutter-free*).
- **Glassmorphism & Depth**: Menggunakan sentuhan elevasi bertingkat, background blur, serta border transparan halus untuk efek kedalaman (*depth*).
- **Intuitif & Ergonomis**: Elemen penting seperti status stok, tombol pencatatan cepat, dan filter dapat diakses hanya dengan 1-2 klik.
- **Micro-Animations**: Transisi halus pada tombol hover, pembukaan modal, dan status update badge agar aplikasi terasa responsif dan hidup.

---

## 2. Palet Warna (Color Palette)

Aplikasi mendukung **Dark Mode (Default)** dan **Light Mode** dengan palet warna terkurasi berbasis HSL / Hex.

### 2.1 Dark Mode Palette (Primary)
- **Background Utama**: `#0F172A` (Slate 900 - Deep Rich Dark)
- **Surface / Card Background**: `rgba(30, 41, 59, 0.7)` (Slate 800 dengan 70% opacity + `backdrop-filter: blur(12px)`)
- **Card Border**: `rgba(255, 255, 255, 0.08)`
- **Primary Accent (Indigo/Violet)**: `#6366F1` (Indigo 500) -> Hover: `#4F46E5`
- **Secondary Accent (Cyan/Teal)**: `#14B8A6` (Teal 500)

### 2.2 Status & Alert Colors
- **Stok Menipis / Warning (Amber/Orange)**:
  - Background: `rgba(245, 158, 11, 0.15)`
  - Text/Border: `#F59E0B` (Amber 500)
- **Stok Habis / Danger (Rose/Red)**:
  - Background: `rgba(244, 63, 94, 0.15)`
  - Text/Border: `#F43F5E` (Rose 500)
- **Stok Aman / Success (Emerald/Green)**:
  - Background: `rgba(16, 185, 129, 0.15)`
  - Text/Border: `#10B981` (Emerald 500)
- **Barang Masuk / Inflow (Emerald)**: `#10B981`
- **Barang Keluar / Outflow (Sky/Blue)**: `#38BDF8`

### 2.3 Neutral Text & Borders
- **Text Primary**: `#F8FAFC` (Slate 50)
- **Text Secondary**: `#94A3B8` (Slate 400)
- **Text Muted / Placeholder**: `#64748B` (Slate 500)
- **Divider / Line**: `rgba(148, 163, 184, 0.12)`

---

## 3. Tipografi (Typography)

Sistem menggunakan font Google Fonts **Plus Jakarta Sans** atau **Inter** untuk keterbacaan tinggi pada data numerik & tabel inventori.

- **Font Family**: `'Plus Jakarta Sans', 'Inter', system-ui, sans-serif`
- **Monospace Font (untuk SKU / Kode Barang)**: `'JetBrains Mono', 'Fira Code', monospace`

### Hierarki Tipografi:
- **Heading 1 (Page Title)**: `24px` / `1.3` line-height / `Weight: 700 (Bold)`
- **Heading 2 (Section Title)**: `18px` / `1.4` line-height / `Weight: 600 (SemiBold)`
- **Heading 3 (Card Header)**: `15px` / `1.4` line-height / `Weight: 600 (SemiBold)`
- **Body Text**: `14px` / `1.5` line-height / `Weight: 400 (Regular)`
- **Small Text / Caption**: `12px` / `1.4` line-height / `Weight: 500 (Medium)`
- **KPI Number Stat**: `28px - 32px` / `1.2` line-height / `Weight: 800 (ExtraBold)`

---

## 4. Layout & Grid System

- **Sidebar Navigation**: Fixed di sisi kiri (lebar `260px` di desktop, collapsible ke `72px` atau mobile drawer).
- **Top Header**: Tinggi `64px` melayang (*sticky top*) dengan fitur pencarian cepat global, indicator status server, dan switch theme.
- **Main Container**: `max-width: 1440px` dengan padding `24px` di sekitar konten.
- **Grid KPI Dashboard**: Responsive 4 kolom (Desktop `1fr 1fr 1fr 1fr`, Tablet `1fr 1fr`, Mobile `1fr`).

---

## 5. Komponen UI Standar

### 5.1 Kartu Stats (KPI Card)
- Transparan glassmorphism dengan subtle border gradient.
- Dilengkapi ikon indikator berwarna di dalam lingkaran latar belakang transparan.
- Angka nilai utama dicetak besar & tebal dengan warna kontras tinggi.

### 5.2 Status Badge (Pill Badge)
- Bentuk rounded-full dengan padding `4px 12px`, font-size `12px`, font-weight `600`.
- Menyajikan status:
  - `<span class="badge badge-success">Stok Aman</span>`
  - `<span class="badge badge-warning">Stok Menipis</span>`
  - `<span class="badge badge-danger">Stok Habis</span>`

### 5.3 Tabel Inventori (Data Table)
- **Header**: Background gelap sedikit lebih solid (`rgba(15, 23, 42, 0.8)`), text uppercase `11px` dengan tracking letter-spacing `0.05em`.
- **Row Hover**: Highlight baris saat dikursorkan dengan warna `rgba(255, 255, 255, 0.03)`.
- **Kolom SKU**: Menggunakan font monospace dengan latar belakang pill abu-abu tipis agar mudah dibaca.

### 5.4 Form & Modal Input
- Modal pop-up berada di tengah layar dengan efek backdrop blur (`backdrop-filter: blur(8px)`).
- Input field dengan border transparan yang menyala (glow indigo) saat `focus`.
- Label input yang jelas dengan penanda wajib `*`.

---

## 6. Animasi & Interaktivitas

- **Hover Button**: Scale tipis `transform: translateY(-2px)` dengan shadow glow.
- **Modal Transition**: Fade-in & Scale-up (`ease-out 0.2s`).
- **Notification Toast**: Slide-in dari sudut kanan atas saat berhasil mencatat transaksi atau menambah barang.
