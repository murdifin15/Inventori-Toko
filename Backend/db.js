const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'inventory.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database at:', dbPath);
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.serialize(() => {
    // 1. Create products table
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sku TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        unit TEXT NOT NULL,
        current_stock INTEGER NOT NULL DEFAULT 0,
        minimum_stock INTEGER NOT NULL DEFAULT 5,
        buy_price REAL NOT NULL DEFAULT 0,
        sell_price REAL NOT NULL DEFAULT 0,
        location TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // 2. Create transactions table
    db.run(`
      CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id INTEGER NOT NULL,
        type TEXT CHECK(type IN ('IN', 'OUT')) NOT NULL,
        quantity INTEGER NOT NULL,
        date TEXT NOT NULL,
        reason_or_supplier TEXT,
        unit_price REAL,
        notes TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE CASCADE
      )
    `);

    // 3. Seed initial categories and products if empty
    db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
      if (err) {
        console.error("Error checking products count:", err.message);
        return;
      }

      if (row.count === 0) {
        console.log("Seeding sample inventory data...");
        const sampleProducts = [
          ['SKU-001', 'Minyak Goreng Filma 2L', 'Sembako', 'Pcs', 25, 10, 32000, 36000, 'Rak A1'],
          ['SKU-002', 'Beras Sentra Ramos 5kg', 'Sembako', 'Bag', 15, 8, 68000, 75000, 'Lantai 1-B'],
          ['SKU-003', 'Gula Pasir Gulaku 1kg', 'Sembako', 'Pcs', 4, 10, 14000, 16500, 'Rak A2'], // Low stock
          ['SKU-004', 'Indomie Goreng Spasial', 'Makanan', 'Dus', 12, 5, 105000, 115000, 'Rak B1'],
          ['SKU-005', 'Kopi Kapal Api 165g', 'Minuman', 'Pcs', 0, 5, 12500, 15000, 'Rak B3'], // Out of stock
          ['SKU-006', 'Susu UHT Ultra Milk 1L', 'Minuman', 'Box', 30, 10, 16000, 19000, 'Rak C1']
        ];

        const insertProduct = db.prepare(`
          INSERT INTO products (sku, name, category, unit, current_stock, minimum_stock, buy_price, sell_price, location)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        sampleProducts.forEach((p) => insertProduct.run(p));
        insertProduct.finalize(() => {
          console.log("Products seeded successfully.");

          // Seed transactions based on seeded products
          db.all("SELECT id, buy_price, current_stock FROM products", (err, rows) => {
            if (err) return;
            const insertTx = db.prepare(`
              INSERT INTO transactions (product_id, type, quantity, date, reason_or_supplier, unit_price, notes)
              VALUES (?, ?, ?, ?, ?, ?, ?)
            `);

            const today = new Date().toISOString().split('T')[0];
            const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

            rows.forEach((prod) => {
              // Initial stock-in transaction
              insertTx.run(prod.id, 'IN', prod.current_stock + 5, yesterday, 'Supplier Utama', prod.buy_price, 'Stok Awal');

              // Small sale transaction (OUT) for some products
              if (prod.id % 2 === 0 && prod.current_stock > 0) {
                insertTx.run(prod.id, 'OUT', 5, today, 'Penjualan Langsung', prod.buy_price, 'Terjual');
              }
            });
            insertTx.finalize(() => {
              console.log("Sample transactions seeded successfully.");
            });
          });
        });
      }
    });
  });
}

module.exports = db;
