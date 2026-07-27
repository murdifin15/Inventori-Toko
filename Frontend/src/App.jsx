import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Package,
  ArrowUpDown,
  Plus,
  ArrowDownLeft,
  ArrowUpRight,
  Search,
  Filter,
  Sun,
  Moon,
  AlertTriangle,
  X,
  Edit,
  Trash2,
  Download,
  RefreshCw,
  Info,
  TrendingUp,
  Printer,
  Coins,
  Menu
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  Legend,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'products', 'transactions'
  const [darkMode, setDarkMode] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Core Data States
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalSKUs: 0,
    totalStockValueBuy: 0,
    totalStockValueSell: 0,
    lowStockAlerts: 0,
    outOfStockAlerts: 0,
    monthlyIn: 0,
    monthlyOut: 0,
    recentTransactions: [],
    topSelling: []
  });

  // Loading States
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadingTransactions, setLoadingTransactions] = useState(false);
  const [loadingStats, setLoadingStats] = useState(false);

  // Filter States
  const [prodSearch, setProdSearch] = useState('');
  const [prodCategory, setProdCategory] = useState('All');
  const [prodStatus, setProdStatus] = useState('all'); // 'all', 'aman', 'menipis', 'habis'
  const [txType, setTxType] = useState('All');
  const [txStartDate, setTxStartDate] = useState('');
  const [txEndDate, setTxEndDate] = useState('');

  // Pagination States
  const [prodCurrentPage, setProdCurrentPage] = useState(1);
  const [txCurrentPage, setTxCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Modals Open State
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null if adding
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [txTypeSelect, setTxTypeSelect] = useState('IN'); // 'IN' or 'OUT'
  const [selectedProductForTx, setSelectedProductForTx] = useState('');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // Form Fields - Product
  const [prodSku, setProdSku] = useState('');
  const [prodName, setProdName] = useState('');
  const [prodCat, setProdCat] = useState('');
  const [prodUnit, setProdUnit] = useState('Pcs');
  const [prodStock, setProdStock] = useState(0);
  const [prodMinStock, setProdMinStock] = useState(5);
  const [prodBuyPrice, setProdBuyPrice] = useState(0);
  const [prodSellPrice, setProdSellPrice] = useState(0);

  // Form Fields - Transaction
  const [txQty, setTxQty] = useState(1);
  const [txDate, setTxDate] = useState(new Date().toISOString().split('T')[0]);
  const [txSourceReason, setTxSourceReason] = useState('');
  const [txNotes, setTxNotes] = useState('');

  // Toast System
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Toggle Theme
  useEffect(() => {
    const isLight = localStorage.getItem('theme') === 'light';
    setDarkMode(!isLight);
    if (isLight) {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.remove('light-mode');
      localStorage.setItem('theme', 'dark');
    }
    setDarkMode(!darkMode);
  };

  // Fetch Core Data
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const url = new URL(`${API_BASE_URL}/products`);
      if (prodSearch) url.searchParams.append('search', prodSearch);
      if (prodCategory && prodCategory !== 'All') url.searchParams.append('category', prodCategory);
      if (prodStatus && prodStatus !== 'all') url.searchParams.append('status', prodStatus);

      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) {
        setProducts(data);
      } else {
        addToast(data.error || 'Gagal memuat produk', 'error');
      }
    } catch (err) {
      addToast('Koneksi server backend terputus', 'error');
    } finally {
      setLoadingProducts(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/categories`);
      const data = await res.json();
      if (res.ok) {
        setCategories(data);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const fetchTransactions = async () => {
    setLoadingTransactions(true);
    try {
      const url = new URL(`${API_BASE_URL}/transactions`);
      if (txType && txType !== 'All') url.searchParams.append('type', txType);
      if (txStartDate) url.searchParams.append('startDate', txStartDate);
      if (txEndDate) url.searchParams.append('endDate', txEndDate);

      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) {
        setTransactions(data);
      } else {
        addToast(data.error || 'Gagal memuat transaksi', 'error');
      }
    } catch (err) {
      console.error('Error fetching transactions:', err);
    } finally {
      setLoadingTransactions(false);
    }
  };

  const fetchStats = async () => {
    setLoadingStats(true);
    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/stats`);
      const data = await res.json();
      if (res.ok) {
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoadingStats(false);
    }
  };

  // Re-fetch data on search / filter updates
  useEffect(() => {
    fetchProducts();
    setProdCurrentPage(1);
  }, [prodSearch, prodCategory, prodStatus]);

  useEffect(() => {
    fetchTransactions();
    setTxCurrentPage(1);
  }, [txType, txStartDate, txEndDate]);

  useEffect(() => {
    fetchStats();
    fetchCategories();
  }, []);

  const refreshAll = () => {
    fetchProducts();
    fetchTransactions();
    fetchStats();
    fetchCategories();
    addToast('Data diperbarui dari server', 'success');
  };

  // Handle Product CRUD Actions
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProdSku('');
    setProdName('');
    setProdCat('');
    setProdUnit('Pcs');
    setProdStock(0);
    setProdMinStock(5);
    setProdBuyPrice(0);
    setProdSellPrice(0);
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod) => {
    setEditingProduct(prod);
    setProdSku(prod.sku);
    setProdName(prod.name);
    setProdCat(prod.category);
    setProdUnit(prod.unit);
    setProdStock(prod.current_stock);
    setProdMinStock(prod.minimum_stock);
    setProdBuyPrice(prod.buy_price);
    setProdSellPrice(prod.sell_price);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!prodSku || !prodName || !prodCat || !prodUnit) {
      addToast('Harap isi field yang wajib (*)', 'error');
      return;
    }

    const payload = {
      sku: prodSku,
      name: prodName,
      category: prodCat,
      unit: prodUnit,
      current_stock: prodStock,
      minimum_stock: prodMinStock,
      buy_price: prodBuyPrice,
      sell_price: prodSellPrice,
      location: null
    };

    try {
      let res, data;
      if (editingProduct) {
        res = await fetch(`${API_BASE_URL}/products/${editingProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        data = await res.json();
      } else {
        res = await fetch(`${API_BASE_URL}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        data = await res.json();
      }

      if (res.ok) {
        addToast(editingProduct ? 'Produk berhasil diperbarui!' : 'Produk berhasil didaftarkan!', 'success');
        setIsProductModalOpen(false);
        refreshAll();
      } else {
        addToast(data.error || 'Gagal menyimpan produk', 'error');
      }
    } catch (err) {
      addToast('Koneksi server gagal', 'error');
    }
  };

  const handleOpenDelete = (prod) => {
    setProductToDelete(prod);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteProduct = async () => {
    if (!productToDelete) return;
    try {
      const res = await fetch(`${API_BASE_URL}/products/${productToDelete.id}`, {
        method: 'DELETE'
      });
      const data = await res.json();

      if (res.ok) {
        addToast('Produk berhasil dihapus!', 'success');
        setIsDeleteModalOpen(false);
        setProductToDelete(null);
        refreshAll();
      } else {
        addToast(data.error || 'Gagal menghapus produk', 'error');
      }
    } catch (err) {
      addToast('Koneksi server gagal', 'error');
    }
  };

  // Handle Transaction Record
  const handleOpenTxModal = (type) => {
    setTxTypeSelect(type);
    setSelectedProductForTx(products[0]?.id || '');
    setTxQty(1);
    setTxDate(new Date().toISOString().split('T')[0]);
    setTxSourceReason(type === 'IN' ? 'Supplier Utama' : 'Penjualan');
    setTxNotes('');
    setIsTxModalOpen(true);
  };

  const handleSaveTransaction = async (e) => {
    e.preventDefault();
    if (!selectedProductForTx || !txQty || !txDate) {
      addToast('Harap lengkapi semua field input', 'error');
      return;
    }

    const payload = {
      product_id: parseInt(selectedProductForTx),
      type: txTypeSelect,
      quantity: parseInt(txQty),
      date: txDate,
      reason_or_supplier: txSourceReason,
      notes: txNotes
    };

    try {
      const res = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (res.ok) {
        addToast(`Transaksi ${txTypeSelect === 'IN' ? 'Masuk' : 'Keluar'} berhasil dicatat!`, 'success');
        setIsTxModalOpen(false);
        refreshAll();
      } else {
        addToast(data.error || 'Gagal mencatat transaksi', 'error');
      }
    } catch (err) {
      addToast('Koneksi server gagal', 'error');
    }
  };

  // CSV Exporters
  const exportProductsToCSV = () => {
    if (products.length === 0) {
      addToast('Tidak ada data produk untuk diekspor', 'error');
      return;
    }
    const headers = ['ID', 'SKU', 'Nama Barang', 'Kategori', 'Satuan', 'Stok Saat Ini', 'Stok Minimum', 'Harga Beli', 'Harga Jual', 'Lokasi Rak', 'Dibuat Pada'];
    const rows = products.map(p => [
      p.id,
      p.sku,
      `"${p.name.replace(/"/g, '""')}"`,
      p.category,
      p.unit,
      p.current_stock,
      p.minimum_stock,
      p.buy_price,
      p.sell_price,
      p.location || '-',
      p.created_at
    ]);

    const csvContent = "data:text/csv;charset=utf-8,"
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Master_Inventori_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Data barang berhasil diekspor ke CSV', 'success');
  };

  const exportTransactionsToCSV = () => {
    if (transactions.length === 0) {
      addToast('Tidak ada data transaksi untuk diekspor', 'error');
      return;
    }
    const headers = ['ID', 'SKU', 'Nama Barang', 'Jenis', 'Qty', 'Satuan', 'Harga Satuan', 'Total', 'Tanggal', 'Supplier/Alasan', 'Catatan'];
    const rows = transactions.map(t => [
      t.id,
      t.product_sku,
      `"${t.product_name.replace(/"/g, '""')}"`,
      t.type,
      t.quantity,
      t.product_unit,
      t.unit_price,
      t.quantity * t.unit_price,
      t.date,
      `"${(t.reason_or_supplier || '-').replace(/"/g, '""')}"`,
      `"${(t.notes || '-').replace(/"/g, '""')}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8,"
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Riwayat_Transaksi_Inventori_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Riwayat transaksi berhasil diekspor ke CSV', 'success');
  };

  const printInventoryPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      addToast('Popup blocker mencegah pembukaan cetak. Harap izinkan popup.', 'error');
      return;
    }

    const todayStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const sortedProducts = [...products].sort((a, b) => a.category.localeCompare(b.category));

    let tableRows = sortedProducts.map(p => `
      <tr>
        <td style="font-family: monospace;">${p.sku}</td>
        <td><strong>${p.name}</strong></td>
        <td>${p.category}</td>
        <td style="text-align: right;">${p.current_stock} ${p.unit}</td>
        <td style="text-align: right;">${formatIDR(p.buy_price)}</td>
        <td style="text-align: right;">${formatIDR(p.sell_price)}</td>
        <td style="text-align: right; font-weight: bold;">${formatIDR(p.current_stock * p.buy_price)}</td>
      </tr>
    `).join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Laporan Master Inventori TokoKu</title>
        <style>
          body {
            font-family: 'Segoe UI', Arial, sans-serif;
            color: #1e293b;
            margin: 40px;
            font-size: 13px;
            line-height: 1.5;
          }
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #3c50e0;
            padding-bottom: 15px;
            margin-bottom: 25px;
          }
          .title h1 {
            margin: 0;
            font-size: 24px;
            color: #1c2434;
          }
          .title p {
            margin: 5px 0 0 0;
            color: #64748b;
          }
          .meta-info {
            text-align: right;
            font-size: 12px;
            color: #64748b;
          }
          .summary-grid {
            display: flex;
            gap: 15px;
            margin-bottom: 25px;
          }
          .summary-card {
            flex: 1;
            border: 1px solid #e2e8f0;
            padding: 15px;
            border-radius: 6px;
            background-color: #f8fafc;
          }
          .summary-card .label {
            font-size: 11px;
            color: #64748b;
            text-transform: uppercase;
            font-weight: bold;
          }
          .summary-card .val {
            font-size: 18px;
            font-weight: 800;
            color: #1c2434;
            margin-top: 5px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
          }
          th {
            background-color: #3c50e0;
            color: white;
            font-weight: bold;
            padding: 10px 12px;
            text-align: left;
            font-size: 11px;
            text-transform: uppercase;
          }
          td {
            padding: 10px 12px;
            border-bottom: 1px solid #e2e8f0;
          }
          tr:nth-child(even) td {
            background-color: #f8fafc;
          }
          .footer {
            margin-top: 40px;
            display: flex;
            justify-content: space-between;
            font-size: 12px;
            color: #64748b;
          }
          .signature-box {
            text-align: center;
            width: 200px;
          }
          .signature-line {
            border-top: 1px solid #64748b;
            margin-top: 50px;
            font-weight: bold;
            padding-top: 5px;
          }
          @media print {
            body { margin: 20px; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="title">
            <h1>TokoKu Inventory Report</h1>
            <p>Laporan Resmi Master Persediaan Gudang</p>
          </div>
          <div class="meta-info">
            <p><strong>Tanggal Cetak:</strong> ${todayStr}</p>
            <p><strong>Petugas:</strong> Administrator</p>
          </div>
        </div>

        <div class="summary-grid">
          <div class="summary-card">
            <div class="label">Total Item SKU</div>
            <div class="val">${stats.totalSKUs} Barang</div>
          </div>
          <div class="summary-card">
            <div class="label">Total Nilai Aset (Harga Modal)</div>
            <div class="val">${formatIDR(stats.totalStockValueBuy)}</div>
          </div>
          <div class="summary-card">
            <div class="label">Estimasi Nilai Jual Aset</div>
            <div class="val">${formatIDR(stats.totalStockValueSell)}</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Nama Barang</th>
              <th>Kategori</th>
              <th style="text-align: right;">Stok</th>
              <th style="text-align: right;">Harga Beli</th>
              <th style="text-align: right;">Harga Jual</th>
              <th style="text-align: right;">Nilai Aset</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>

        <div class="footer">
          <div>
            <p>* Laporan ini digenerate secara otomatis oleh sistem TokoKu.</p>
            <p>* Seluruh perhitungan nilai aset berdasarkan stok aktif terkini.</p>
          </div>
          <div class="signature-box">
            <p>Dicetak & Disetujui Oleh,</p>
            <div class="signature-line">Owner Toko</div>
          </div>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 300);
          }
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  const printTransactionsPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      addToast('Popup blocker mencegah pembukaan cetak. Harap izinkan popup.', 'error');
      return;
    }

    const todayStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

    let tableRows = transactions.map(t => `
      <tr>
        <td>${new Date(t.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
        <td style="font-family: monospace;">${t.product_sku}</td>
        <td><strong>${t.product_name}</strong></td>
        <td>
          <span style="color: ${t.type === 'IN' ? '#10b981' : '#e11d48'}; font-weight: bold;">
            ${t.type === 'IN' ? 'MASUK (IN)' : 'KELUAR (OUT)'}
          </span>
        </td>
        <td style="text-align: right; font-weight: bold; color: ${t.type === 'IN' ? '#10b981' : '#e11d48'}">
          ${t.type === 'IN' ? '+' : '-'}${t.quantity} ${t.product_unit}
        </td>
        <td style="text-align: right;">${formatIDR(t.unit_price)}</td>
        <td style="text-align: right; font-weight: bold;">${formatIDR(t.quantity * t.unit_price)}</td>
        <td>${t.reason_or_supplier || '-'}</td>
        <td>${t.notes || '-'}</td>
      </tr>
    `).join('');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Laporan Transaksi Persediaan TokoKu</title>
        <style>
          body {
            font-family: 'Segoe UI', Arial, sans-serif;
            color: #1e293b;
            margin: 40px;
            font-size: 12px;
            line-height: 1.5;
          }
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #e11d48;
            padding-bottom: 15px;
            margin-bottom: 25px;
          }
          .title h1 {
            margin: 0;
            font-size: 24px;
            color: #1c2434;
          }
          .title p {
            margin: 5px 0 0 0;
            color: #64748b;
          }
          .meta-info {
            text-align: right;
            font-size: 12px;
            color: #64748b;
          }
          .summary-grid {
            display: flex;
            gap: 15px;
            margin-bottom: 25px;
          }
          .summary-card {
            flex: 1;
            border: 1px solid #e2e8f0;
            padding: 15px;
            border-radius: 6px;
            background-color: #f8fafc;
          }
          .summary-card .label {
            font-size: 11px;
            color: #64748b;
            text-transform: uppercase;
            font-weight: bold;
          }
          .summary-card .val {
            font-size: 18px;
            font-weight: 800;
            color: #1c2434;
            margin-top: 5px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
          }
          th {
            background-color: #1c2434;
            color: white;
            font-weight: bold;
            padding: 10px 12px;
            text-align: left;
            font-size: 10px;
            text-transform: uppercase;
          }
          td {
            padding: 10px 12px;
            border-bottom: 1px solid #e2e8f0;
          }
          tr:nth-child(even) td {
            background-color: #f8fafc;
          }
          .footer {
            margin-top: 40px;
            display: flex;
            justify-content: space-between;
            font-size: 12px;
            color: #64748b;
          }
          .signature-box {
            text-align: center;
            width: 200px;
          }
          .signature-line {
            border-top: 1px solid #64748b;
            margin-top: 50px;
            font-weight: bold;
            padding-top: 5px;
          }
          @media print {
            body { margin: 20px; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="title">
            <h1>TokoKu Transaction Audit Report</h1>
            <p>Laporan Resmi Mutasi & Aliran Persediaan Barang</p>
          </div>
          <div class="meta-info">
            <p><strong>Tanggal Cetak:</strong> ${todayStr}</p>
            <p><strong>Petugas:</strong> Administrator</p>
          </div>
        </div>

        <div class="summary-grid">
          <div class="summary-card" style="border-left: 4px solid #10b981;">
            <div class="label">Total Barang Masuk (IN)</div>
            <div class="val">${stats.monthlyIn} Unit</div>
          </div>
          <div class="summary-card" style="border-left: 4px solid #e11d48;">
            <div class="label">Total Barang Keluar (OUT)</div>
            <div class="val">${stats.monthlyOut} Unit</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>SKU</th>
              <th>Nama Barang</th>
              <th>Jenis</th>
              <th style="text-align: right;">Jumlah</th>
              <th style="text-align: right;">Harga Satuan</th>
              <th style="text-align: right;">Subtotal</th>
              <th>Supplier/Alasan</th>
              <th>Catatan</th>
            </tr>
          </thead>
          <tbody>
            ${tableRows}
          </tbody>
        </table>

        <div class="footer">
          <div>
            <p>* Laporan ini mencakup data transaksi mutasi barang yang terfilter.</p>
            <p>* Di-generate secara otomatis oleh sistem inventori TokoKu.</p>
          </div>
          <div class="signature-box">
            <p>Dicetak & Disetujui Oleh,</p>
            <div class="signature-line">Owner Toko</div>
          </div>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
            }, 300);
          }
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  // Chart data preprocessors
  const getWeeklyChartData = () => {
    const dailyData = {};
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const displayStr = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
      dailyData[dateStr] = { date: displayStr, masuk: 0, keluar: 0 };
    }

    transactions.forEach(tx => {
      if (dailyData[tx.date]) {
        if (tx.type === 'IN') {
          dailyData[tx.date].masuk += tx.quantity;
        } else {
          dailyData[tx.date].keluar += tx.quantity;
        }
      }
    });

    return Object.values(dailyData);
  };

  const getCategoryChartData = () => {
    const cats = {};
    products.forEach(p => {
      if (!cats[p.category]) {
        cats[p.category] = 0;
      }
      cats[p.category] += p.current_stock;
    });

    const colors = ['#3c50e0', '#10b981', '#f59e0b', '#f43f5e', '#38bdf8', '#a855f7', '#ec4899'];

    return Object.entries(cats).map(([name, value], i) => ({
      name,
      value,
      color: colors[i % colors.length]
    })).filter(item => item.value > 0);
  };

  const categoryChartData = getCategoryChartData();
  const weeklyChartData = getWeeklyChartData();

  // Helper format currency IDR
  const formatIDR = (num) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
  };

  // Products Pagination variables
  const prodTotalItems = products.length;
  const prodTotalPages = Math.ceil(prodTotalItems / itemsPerPage) || 1;
  const prodStartRange = prodTotalItems === 0 ? 0 : (prodCurrentPage - 1) * itemsPerPage + 1;
  const prodEndRange = Math.min(prodCurrentPage * itemsPerPage, prodTotalItems);
  const paginatedProducts = products.slice((prodCurrentPage - 1) * itemsPerPage, prodCurrentPage * itemsPerPage);

  // Transactions Pagination variables
  const txTotalItems = transactions.length;
  const txTotalPages = Math.ceil(txTotalItems / itemsPerPage) || 1;
  const txStartRange = txTotalItems === 0 ? 0 : (txCurrentPage - 1) * itemsPerPage + 1;
  const txEndRange = Math.min(txCurrentPage * itemsPerPage, txTotalItems);
  const paginatedTransactions = transactions.slice((txCurrentPage - 1) * itemsPerPage, txCurrentPage * itemsPerPage);

  const getPageNumbersList = (currentPage, totalPages) => {
    const pages = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="app-container">
      {/* Toast container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <Info size={16} />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Overlay background for mobile menu */}
      <div
        className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
      ></div>

      {/* Sidebar Navigation (TailAdmin Style) */}
      <aside className={`sidebar-container ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div style={{ backgroundColor: 'var(--primary)', padding: '10px', borderRadius: '8px', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Package size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '800', lineHeight: '1.2', color: '#ffffff' }}>TokoKu</h2>
            <span style={{ fontSize: '11px', color: '#8a99ad', fontWeight: '600', letterSpacing: '0.05em' }}>INTERNAL INVENTORI</span>
          </div>
        </div>

        <div className="sidebar-section-title">Menu Utama</div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button
            className={`sidebar-menu-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>

          <button
            className={`sidebar-menu-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => { setActiveTab('products'); setIsSidebarOpen(false); }}
          >
            <Package size={18} />
            <span>Daftar Barang</span>
          </button>

          <button
            className={`sidebar-menu-btn ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => { setActiveTab('transactions'); setIsSidebarOpen(false); }}
          >
            <ArrowUpDown size={18} />
            <span>Transaksi Stok</span>
          </button>
        </nav>

        <div className="sidebar-section-title">Aksi Cepat</div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button className="sidebar-menu-btn" onClick={() => { handleOpenTxModal('IN'); setIsSidebarOpen(false); }} style={{ color: 'var(--status-safe-text)' }}>
            <ArrowDownLeft size={18} />
            <span>Catat Barang Masuk</span>
          </button>
          <button className="sidebar-menu-btn" onClick={() => { handleOpenTxModal('OUT'); setIsSidebarOpen(false); }} style={{ color: 'var(--status-danger-text)' }}>
            <ArrowUpRight size={18} />
            <span>Catat Barang Keluar</span>
          </button>
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px' }}>
          <button onClick={toggleTheme} className="sidebar-menu-btn">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            <span>{darkMode ? 'Mode Terang' : 'Mode Gelap'}</span>
          </button>
          <button onClick={refreshAll} className="sidebar-menu-btn">
            <RefreshCw size={18} className={loadingProducts || loadingStats || loadingTransactions ? 'animate-spin' : ''} />
            <span>Sinkron Data</span>
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="main-area">
        {/* Topbar / Sticky Header */}
        <header className="topbar-container">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* Hamburger toggle button on mobile */}
            <button
              className="mobile-menu-toggle"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu size={22} />
            </button>
            <div>
              <h1 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-primary)' }}>
                {activeTab === 'dashboard' && 'Dashboard Pemilik Toko'}
                {activeTab === 'products' && 'Kelola Persediaan Barang'}
                {activeTab === 'transactions' && 'Log Pergerakan Barang'}
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '2px' }} className="topbar-subtitle">
                Sistem pencatatan internal gudang dan pemantauan stok real-time.
              </p>
            </div>
          </div>

          {/* Global Search Bar */}
          <div className="topbar-search-wrapper">
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              type="text"
              placeholder="Cari SKU atau nama barang..."
              className="form-control"
              value={prodSearch}
              onChange={(e) => {
                setProdSearch(e.target.value);
                if (activeTab !== 'products') {
                  setActiveTab('products');
                }
              }}
              style={{
                paddingLeft: '44px',
                width: '100%',
                backgroundColor: 'var(--bg-app)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                fontSize: '14px',
                height: '42px',
                transition: 'border-color var(--transition-fast)'
              }}
            />
          </div>
        </header>

        {/* Content Body */}
        <div className="content-body">
          {/* VIEW 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="view-container" style={{ gap: '32px' }}>
              {/* KPI Cards Grid (TailAdmin Style) */}
              <div className="kpi-grid">
                <div className="kpi-card">
                  <div className="kpi-icon-container" style={{ backgroundColor: 'rgba(60, 80, 224, 0.12)', color: '#3c50e0' }}>
                    <Package size={22} />
                  </div>
                  <h3 className="kpi-value">{loadingStats ? '...' : stats.totalSKUs}</h3>
                  <div className="kpi-footer">
                    <span className="kpi-title">Total Jenis SKU</span>
                    <span className="kpi-trend trend-neutral">Aktif</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-icon-container" style={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
                    <Coins size={22} />
                  </div>
                  <h3 className="kpi-value">{loadingStats ? '...' : formatIDR(stats.totalStockValueBuy)}</h3>
                  <div className="kpi-footer">
                    <span className="kpi-title">Total Aset (Beli)</span>
                    <span className="kpi-trend trend-green" style={{ fontSize: '10px' }}>
                      Jual: {loadingStats ? '...' : formatIDR(stats.totalStockValueSell)}
                    </span>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-icon-container" style={{ backgroundColor: 'rgba(14, 165, 233, 0.12)', color: '#0ea5e9' }}>
                    <TrendingUp size={22} />
                  </div>
                  <h3 className="kpi-value">{loadingStats ? '...' : formatIDR(stats.totalStockValueSell - stats.totalStockValueBuy)}</h3>
                  <div className="kpi-footer">
                    <span className="kpi-title">Potensi Keuntungan</span>
                    <span className="kpi-trend trend-green" style={{ color: '#0ea5e9' }}>Margin</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-icon-container" style={{ backgroundColor: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b' }}>
                    <AlertTriangle size={22} />
                  </div>
                  <h3 className="kpi-value">{loadingStats ? '...' : stats.lowStockAlerts}</h3>
                  <div className="kpi-footer">
                    <span className="kpi-title">Stok Kritis (Menipis)</span>
                    <span className="kpi-trend trend-amber">Restock</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-icon-container" style={{ backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
                    <ArrowDownLeft size={22} />
                  </div>
                  <h3 className="kpi-value">{loadingStats ? '...' : `+${stats.monthlyIn}`}</h3>
                  <div className="kpi-footer">
                    <span className="kpi-title">Barang Masuk (Bulan Ini)</span>
                    <span className="kpi-trend trend-green">Masuk</span>
                  </div>
                </div>

                <div className="kpi-card">
                  <div className="kpi-icon-container" style={{ backgroundColor: 'rgba(244, 63, 94, 0.12)', color: '#f43f5e' }}>
                    <ArrowUpRight size={22} />
                  </div>
                  <h3 className="kpi-value">{loadingStats ? '...' : `-${stats.monthlyOut}`}</h3>
                  <div className="kpi-footer">
                    <span className="kpi-title">Barang Keluar (Bulan Ini)</span>
                    <span className="kpi-trend trend-red">Keluar</span>
                  </div>
                </div>
              </div>

              {/* Visual Charts Grid - Row 1 */}
              <div className="dashboard-grid">
                {/* Line Chart In/Out */}
                <div className="glass-card" style={{ minHeight: '380px', display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px' }}>Tren Aliran Stok (7 Hari Terakhir)</h3>
                  <div className="chart-scroll-wrapper" style={{ flex: 1, minHeight: '280px' }}>
                    {loadingTransactions ? (
                      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>Memuat grafik...</div>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={weeklyChartData}>
                          <defs>
                            <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--status-safe-text)" stopOpacity={0.15} />
                              <stop offset="95%" stopColor="var(--status-safe-text)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--outflow-color)" stopOpacity={0.15} />
                              <stop offset="95%" stopColor="var(--outflow-color)" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" strokeOpacity={0.5} />
                          <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={11} />
                          <YAxis stroke="var(--text-secondary)" fontSize={11} />
                          <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '6px', color: 'var(--text-primary)' }} />
                          <Area name="Qty Masuk (+)" type="monotone" dataKey="masuk" stroke="var(--status-safe-text)" fillOpacity={1} fill="url(#colorIn)" strokeWidth={2} />
                          <Area name="Qty Keluar (-)" type="monotone" dataKey="keluar" stroke="var(--outflow-color)" fillOpacity={1} fill="url(#colorOut)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Pie Chart categories */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', minHeight: '380px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Sebaran Kategori Barang</h3>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '280px' }}>
                    {categoryChartData.length === 0 ? (
                      <div style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: '13px' }}>Tidak ada data stok barang</div>
                    ) : (
                      <>
                        <ResponsiveContainer width="100%" height={220}>
                          <PieChart>
                            <Pie
                              data={categoryChartData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={85}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {categoryChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value) => `${value} unit`} contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '6px', color: 'var(--text-primary)' }} />
                          </PieChart>
                        </ResponsiveContainer>

                        {/* Custom Legend */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginTop: '16px', maxHeight: '80px', overflowY: 'auto', width: '100%' }}>
                          {categoryChartData.map((entry, index) => (
                            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: '500' }}>
                              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: entry.color }}></span>
                              <span style={{ color: 'var(--text-primary)' }}>{entry.name} ({entry.value})</span>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Row 2: Bar Chart (1fr) + Low Stock Alerts Table (1fr) */}
              <div className="dashboard-grid-half">
                {/* Bar Chart Top 5 Selling Products */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', minHeight: '380px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>5 Produk Paling Laris Bulan Ini</h3>
                  <div className="chart-scroll-wrapper" style={{ flex: 1, minHeight: '280px' }}>
                    {loadingStats ? (
                      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center' }}>Memuat grafik...</div>
                    ) : !stats.topSelling || stats.topSelling.length === 0 ? (
                      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '13px' }}>
                        Belum ada penjualan (transaksi keluar) bulan ini.
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stats.topSelling} layout="vertical" margin={{ top: 10, right: 30, left: 10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" strokeOpacity={0.5} horizontal={false} />
                          <XAxis type="number" stroke="var(--text-secondary)" fontSize={11} />
                          <YAxis dataKey="name" type="category" stroke="var(--text-secondary)" fontSize={10} width={100} tickFormatter={(value) => value.length > 15 ? `${value.substring(0, 12)}...` : value} />
                          <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '6px', color: 'var(--text-primary)' }} />
                          <Bar name="Unit Terjual" dataKey="value" fill="var(--outflow-color)" radius={[0, 4, 4, 0]}>
                            {stats.topSelling.map((entry, index) => {
                              const colors = ['#f43f5e', '#ec4899', '#fb7185', '#fda4af', '#ffe4e6'];
                              return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                            })}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Low Stock Alerts Widget */}
                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', minHeight: '380px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--status-warning-text)', marginBottom: '20px' }}>
                    <AlertTriangle size={20} />
                    <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-primary)' }}>Peringatan Stok Menipis / Habis</h3>
                  </div>
                  <div className="table-wrapper" style={{ flex: 1, overflowY: 'auto' }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>SKU</th>
                          <th>Nama Barang</th>
                          <th>Kategori</th>
                          <th>Stok Minim</th>
                          <th>Stok Saat Ini</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.filter(p => p.current_stock <= p.minimum_stock).length === 0 ? (
                          <tr>
                            <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '24px' }}>
                              Semua stok barang dalam kondisi aman. Bagus!
                            </td>
                          </tr>
                        ) : (
                          products
                            .filter(p => p.current_stock <= p.minimum_stock)
                            .slice(0, 5)
                            .map((prod) => (
                              <tr key={prod.id}>
                                <td><span className="sku-code">{prod.sku}</span></td>
                                <td style={{ fontWeight: '600' }}>{prod.name}</td>
                                <td>{prod.category}</td>
                                <td>{prod.minimum_stock} {prod.unit}</td>
                                <td style={{ fontWeight: '700', color: prod.current_stock === 0 ? 'var(--status-danger-text)' : 'var(--status-warning-text)' }}>
                                  {prod.current_stock} {prod.unit}
                                </td>
                                <td>
                                  <span className={`badge ${prod.current_stock === 0 ? 'badge-danger' : 'badge-warning'}`}>
                                    {prod.current_stock === 0 ? 'Habis' : 'Menipis'}
                                  </span>
                                </td>
                              </tr>
                            ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: PRODUCTS LIST */}
          {activeTab === 'products' && (
            <div className="view-container" style={{ gap: '24px' }}>
              {/* Filters and Actions */}
              <div className="glass-card filter-bar-row">
                {/* 2-column symmetric filter grid */}
                <div className="filter-2col-grid">
                  <div className="filter-field">
                    <label className="form-label">
                      <Filter size={12} style={{ color: 'var(--text-muted)', marginRight: '4px', verticalAlign: 'middle' }} />
                      Kategori Barang
                    </label>
                    <select
                      className="form-control"
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value)}
                    >
                      <option value="All">Semua Kategori</option>
                      {categories.map((cat, i) => (
                        <option key={i} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div className="filter-field">
                    <label className="form-label">Status Stok</label>
                    <select
                      className="form-control"
                      value={prodStatus}
                      onChange={(e) => setProdStatus(e.target.value)}
                    >
                      <option value="all">Semua Status Stok</option>
                      <option value="aman">Status: Aman</option>
                      <option value="menipis">Status: Menipis</option>
                      <option value="habis">Status: Habis / Kosong</option>
                    </select>
                  </div>
                </div>

                {/* Action Buttons Container */}
                <div className="filter-actions-inline">
                  <div className="filter-export-buttons">
                    <button className="btn btn-outline" onClick={printInventoryPDF} style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                      <Printer size={16} />
                      <span>Cetak PDF</span>
                    </button>
                    <button className="btn btn-outline" onClick={exportProductsToCSV}>
                      <Download size={16} />
                      <span>Ekspor CSV</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Inventory Data Table */}
              <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="table-card-header">
                  <h3>Daftar Inventori Barang</h3>
                  <button className="btn btn-primary btn-add-product" onClick={handleOpenAddProduct}>
                    <Plus size={16} />
                    <span>Daftar Barang Baru</span>
                  </button>
                </div>
                {loadingProducts ? (
                  <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>Memuat data produk dari database...</div>
                ) : (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>SKU</th>
                          <th>Nama Barang</th>
                          <th>Kategori</th>
                          <th>Stok Saat Ini</th>
                          <th>Stok Minimum</th>
                          <th>Harga Beli</th>
                          <th>Harga Jual</th>
                          <th style={{ textAlign: 'center' }}>Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.length === 0 ? (
                          <tr>
                            <td colSpan="8" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
                              Tidak ada data produk yang ditemukan. Silakan tambahkan barang baru.
                            </td>
                          </tr>
                        ) : (
                          paginatedProducts.map((prod) => {
                            let stockStatus = 'aman';
                            if (prod.current_stock === 0) stockStatus = 'habis';
                            else if (prod.current_stock <= prod.minimum_stock) stockStatus = 'menipis';

                            return (
                              <tr key={prod.id}>
                                <td><span className="sku-code">{prod.sku}</span></td>
                                <td>
                                  <div style={{ fontWeight: '600' }}>{prod.name}</div>
                                </td>
                                <td>
                                  <span style={{ fontSize: '12px', opacity: 0.8, backgroundColor: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '4px' }}>
                                    {prod.category}
                                  </span>
                                </td>
                                <td style={{ fontWeight: '700' }}>
                                  <span className={`badge ${stockStatus === 'aman' ? 'badge-success' :
                                      stockStatus === 'menipis' ? 'badge-warning' : 'badge-danger'
                                    }`} style={{ marginRight: '8px' }}>
                                    {prod.current_stock} {prod.unit}
                                  </span>
                                </td>
                                <td style={{ color: 'var(--text-secondary)' }}>{prod.minimum_stock} {prod.unit}</td>
                                <td>{formatIDR(prod.buy_price)}</td>
                                <td style={{ fontWeight: '600', color: 'var(--secondary)' }}>{formatIDR(prod.sell_price)}</td>
                                <td>
                                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                                    <button
                                      className="btn btn-outline"
                                      onClick={() => handleOpenEditProduct(prod)}
                                      style={{ padding: '6px 10px' }}
                                      title="Edit Produk"
                                    >
                                      <Edit size={14} />
                                    </button>
                                    <button
                                      className="btn btn-danger"
                                      onClick={() => handleOpenDelete(prod)}
                                      style={{ padding: '6px 10px' }}
                                      title="Hapus Produk"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {products.length > 0 && (
                  <div className="table-pagination-bar">
                    <div className="pagination-info">
                      Menampilkan <strong>{prodStartRange} - {prodEndRange}</strong> dari <strong>{prodTotalItems}</strong> barang
                    </div>
                    <div className="pagination-buttons">
                      <button
                        className="btn-pagination"
                        onClick={() => setProdCurrentPage(1)}
                        disabled={prodCurrentPage === 1}
                      >
                        Awal
                      </button>
                      <button
                        className="btn-pagination"
                        onClick={() => setProdCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={prodCurrentPage === 1}
                      >
                        Sebelumnya
                      </button>

                      {getPageNumbersList(prodCurrentPage, prodTotalPages).map(pageNum => (
                        <button
                          key={pageNum}
                          className={`btn-pagination-num ${prodCurrentPage === pageNum ? 'active' : ''}`}
                          onClick={() => setProdCurrentPage(pageNum)}
                        >
                          {pageNum}
                        </button>
                      ))}

                      <button
                        className="btn-pagination"
                        onClick={() => setProdCurrentPage(prev => Math.min(prev + 1, prodTotalPages))}
                        disabled={prodCurrentPage === prodTotalPages}
                      >
                        Berikutnya
                      </button>
                      <button
                        className="btn-pagination"
                        onClick={() => setProdCurrentPage(prodTotalPages)}
                        disabled={prodCurrentPage === prodTotalPages}
                      >
                        Akhir
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* VIEW 3: TRANSACTIONS HISTORY LOG */}
          {activeTab === 'transactions' && (
            <div className="view-container" style={{ gap: '24px' }}>
              {/* Filter Log Bar */}
              <div className="glass-card filter-bar-row">
                {/* 3-column symmetric filter grid */}
                <div className="filter-3col-grid">
                  <div className="filter-field">
                    <label className="form-label">Jenis Transaksi</label>
                    <select
                      className="form-control"
                      value={txType}
                      onChange={(e) => setTxType(e.target.value)}
                    >
                      <option value="All">Semua Transaksi</option>
                      <option value="IN">Masuk (IN)</option>
                      <option value="OUT">Keluar (OUT)</option>
                    </select>
                  </div>

                  <div className="filter-field">
                    <label className="form-label">Dari Tanggal</label>
                    <input
                      type="date"
                      className="form-control"
                      value={txStartDate}
                      onChange={(e) => setTxStartDate(e.target.value)}
                    />
                  </div>

                  <div className="filter-field">
                    <label className="form-label">Sampai Tanggal</label>
                    <input
                      type="date"
                      className="form-control"
                      value={txEndDate}
                      onChange={(e) => setTxEndDate(e.target.value)}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="filter-actions-inline">
                  <div className="filter-export-buttons">
                    <button className="btn btn-outline" onClick={printTransactionsPDF} style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                      <Printer size={16} />
                      <span>Cetak PDF</span>
                    </button>
                    <button className="btn btn-outline" onClick={exportTransactionsToCSV}>
                      <Download size={16} />
                      <span>Ekspor Laporan CSV</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Transaction Logs Table */}
              <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                {loadingTransactions ? (
                  <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>Memuat riwayat transaksi dari database...</div>
                ) : (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Waktu Transaksi</th>
                          <th>SKU</th>
                          <th>Nama Barang</th>
                          <th>Jenis</th>
                          <th style={{ textAlign: 'right' }}>Jumlah (Qty)</th>
                          <th>Harga Satuan</th>
                          <th>Total Aset Terkait</th>
                          <th>Supplier / Tujuan</th>
                          <th>Catatan</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transactions.length === 0 ? (
                          <tr>
                            <td colSpan="9" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '40px' }}>
                              Tidak ada riwayat transaksi pada filter rentang ini.
                            </td>
                          </tr>
                        ) : (
                          paginatedTransactions.map((tx) => (
                            <tr key={tx.id}>
                              <td style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                                {new Date(tx.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                              </td>
                              <td><span className="sku-code">{tx.product_sku}</span></td>
                              <td style={{ fontWeight: '600' }}>{tx.product_name}</td>
                              <td>
                                <span className={`badge ${tx.type === 'IN' ? 'badge-success' : 'badge-danger'}`} style={{ backgroundColor: tx.type === 'IN' ? 'var(--status-safe-bg)' : 'var(--status-danger-bg)', color: tx.type === 'IN' ? 'var(--status-safe-text)' : 'var(--status-danger-text)', border: `1px solid ${tx.type === 'IN' ? 'var(--status-safe-border)' : 'var(--status-danger-border)'}` }}>
                                  {tx.type === 'IN' ? 'MASUK (IN)' : 'KELUAR (OUT)'}
                                </span>
                              </td>
                              <td style={{ textAlign: 'right', fontWeight: '700', color: tx.type === 'IN' ? 'var(--status-safe-text)' : 'var(--status-danger-text)' }}>
                                {tx.type === 'IN' ? '+' : '-'}{tx.quantity} {tx.product_unit}
                              </td>
                              <td>{formatIDR(tx.unit_price)}</td>
                              <td style={{ fontWeight: '600' }}>{formatIDR(tx.quantity * tx.unit_price)}</td>
                              <td><span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500' }}>{tx.reason_or_supplier || '-'}</span></td>
                              <td><span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{tx.notes || '-'}</span></td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {transactions.length > 0 && (
                  <div className="table-pagination-bar">
                    <div className="pagination-info">
                      Menampilkan <strong>{txStartRange} - {txEndRange}</strong> dari <strong>{txTotalItems}</strong> transaksi
                    </div>
                    <div className="pagination-buttons">
                      <button
                        className="btn-pagination"
                        onClick={() => setTxCurrentPage(1)}
                        disabled={txCurrentPage === 1}
                      >
                        Awal
                      </button>
                      <button
                        className="btn-pagination"
                        onClick={() => setTxCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={txCurrentPage === 1}
                      >
                        Sebelumnya
                      </button>

                      {getPageNumbersList(txCurrentPage, txTotalPages).map(pageNum => (
                        <button
                          key={pageNum}
                          className={`btn-pagination-num ${txCurrentPage === pageNum ? 'active' : ''}`}
                          onClick={() => setTxCurrentPage(pageNum)}
                        >
                          {pageNum}
                        </button>
                      ))}

                      <button
                        className="btn-pagination"
                        onClick={() => setTxCurrentPage(prev => Math.min(prev + 1, txTotalPages))}
                        disabled={txCurrentPage === txTotalPages}
                      >
                        Berikutnya
                      </button>
                      <button
                        className="btn-pagination"
                        onClick={() => setTxCurrentPage(txTotalPages)}
                        disabled={txCurrentPage === txTotalPages}
                      >
                        Akhir
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: ADD / EDIT PRODUCT */}
      {isProductModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 style={{ fontSize: '18px', fontWeight: '800' }}>
                {editingProduct ? `Edit Informasi Barang (${editingProduct.name})` : 'Daftarkan Barang Baru'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSaveProduct}>
              <div className="modal-body form-grid-2col">
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Nama Barang <span style={{ color: 'var(--status-danger-text)' }}>*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Susu Bendera Cokelat 1L"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Kode SKU / Barcode <span style={{ color: 'var(--status-danger-text)' }}>*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: SKU-88001"
                    required
                    value={prodSku}
                    onChange={(e) => setProdSku(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Kategori <span style={{ color: 'var(--status-danger-text)' }}>*</span></label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Sembako, Minuman, Obat"
                    required
                    value={prodCat}
                    onChange={(e) => setProdCat(e.target.value)}
                    list="category-suggestions"
                  />
                  <datalist id="category-suggestions">
                    {categories.map((c, i) => <option key={i} value={c} />)}
                  </datalist>
                </div>

                <div className="form-group">
                  <label className="form-label">Satuan Barang <span style={{ color: 'var(--status-danger-text)' }}>*</span></label>
                  <select
                    className="form-control"
                    value={prodUnit}
                    onChange={(e) => setProdUnit(e.target.value)}
                  >
                    <option value="Pcs">Pcs (Pcs)</option>
                    <option value="Box">Box (Box)</option>
                    <option value="Dus">Dus (Dus)</option>
                    <option value="Kg">Kg (Kilogram)</option>
                    <option value="Pack">Pack (Pack)</option>
                    <option value="Liter">Liter (Liter)</option>
                    <option value="Unit">Unit (Unit)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Batas Minimal Stok (Alert)</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={prodMinStock}
                    onChange={(e) => setProdMinStock(parseInt(e.target.value) || 0)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Harga Beli Satuan (Modal Rp)</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={prodBuyPrice}
                    onChange={(e) => setProdBuyPrice(parseFloat(e.target.value) || 0)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Harga Jual Satuan (Rp)</label>
                  <input
                    type="number"
                    className="form-control"
                    min="0"
                    value={prodSellPrice}
                    onChange={(e) => setProdSellPrice(parseFloat(e.target.value) || 0)}
                  />
                </div>

                {!editingProduct && (
                  <div className="form-group" style={{ gridColumn: 'span 2' }}>
                    <label className="form-label">Stok Awal Saat Ini</label>
                    <input
                      type="number"
                      className="form-control"
                      min="0"
                      value={prodStock}
                      onChange={(e) => setProdStock(parseInt(e.target.value) || 0)}
                    />
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Otomatis mencatat log transaksi Masuk untuk pendataan awal.</span>
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsProductModalOpen(false)}>Batal</button>
                <button type="submit" className="btn btn-primary">Simpan Barang</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: RECORD TRANSACTION IN / OUT */}
      {isTxModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 style={{ fontSize: '18px', fontWeight: '800' }}>
                Catat Aliran: {txTypeSelect === 'IN' ? 'Barang Masuk (Restock)' : 'Barang Keluar (Stok Berkurang)'}
              </h3>
              <button
                onClick={() => setIsTxModalOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSaveTransaction}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

                <div className="form-group">
                  <label className="form-label">Pilih Barang / Produk</label>
                  <select
                    className="form-control"
                    value={selectedProductForTx}
                    onChange={(e) => setSelectedProductForTx(e.target.value)}
                    required
                  >
                    <option value="" disabled>-- Pilih barang dari gudang --</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.sku} - {p.name} (Stok: {p.current_stock} {p.unit})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-row-2col">
                  <div className="form-group">
                    <label className="form-label">Jumlah (Qty)</label>
                    <input
                      type="number"
                      className="form-control"
                      min="1"
                      required
                      value={txQty}
                      onChange={(e) => setTxQty(parseInt(e.target.value) || 1)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Tanggal</label>
                    <input
                      type="date"
                      className="form-control"
                      required
                      value={txDate}
                      onChange={(e) => setTxDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    {txTypeSelect === 'IN' ? 'Nama Supplier / Pihak Pengirim' : 'Alasan Keluar'}
                  </label>
                  {txTypeSelect === 'IN' ? (
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Contoh: PT. Sumber Makmur"
                      value={txSourceReason}
                      onChange={(e) => setTxSourceReason(e.target.value)}
                    />
                  ) : (
                    <select
                      className="form-control"
                      value={txSourceReason}
                      onChange={(e) => setTxSourceReason(e.target.value)}
                    >
                      <option value="Penjualan">Penjualan Langsung</option>
                      <option value="Barang Rusak">Barang Rusak / Cacat</option>
                      <option value="Kadaluarsa">Kadaluarsa (Expired)</option>
                      <option value="Pemakaian Sendiri">Pemakaian Toko / Sendiri</option>
                      <option value="Lain-lain">Lain-lain</option>
                    </select>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Catatan Tambahan (Keterangan)</label>
                  <textarea
                    className="form-control"
                    placeholder="Nomor faktur, batch ID, atau keterangan detail..."
                    rows="3"
                    value={txNotes}
                    onChange={(e) => setTxNotes(e.target.value)}
                    style={{ resize: 'vertical' }}
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setIsTxModalOpen(false)}>Batal</button>
                <button type="submit" className="btn btn-primary">Simpan Transaksi</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: DELETE PRODUCT CONFIRMATION */}
      {isDeleteModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--status-danger-text)' }}>Hapus Data Barang</h3>
              <button onClick={() => setIsDeleteModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p style={{ color: 'var(--text-primary)', fontSize: '14px', lineHeight: '1.6' }}>
                Apakah Anda yakin ingin menghapus barang <strong style={{ color: 'var(--primary)' }}>{productToDelete?.name} ({productToDelete?.sku})</strong> dari inventori?
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '10px' }}>
                Tindakan ini juga akan menghapus seluruh data riwayat transaksi yang berkaitan dengan barang ini dari database secara permanen.
              </p>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline" onClick={() => setIsDeleteModalOpen(false)}>Batal</button>
              <button type="button" className="btn btn-danger" onClick={handleDeleteProduct}>Ya, Hapus Permanen</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
