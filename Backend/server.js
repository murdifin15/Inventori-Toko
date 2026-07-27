const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ==========================================
// 1. PRODUCTS ROUTE
// ==========================================

// GET all products (with search and filter)
app.get('/api/products', (req, res) => {
  const { search, category, status } = req.query;
  let query = 'SELECT * FROM products WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (sku LIKE ? OR name LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category && category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  if (status) {
    if (status === 'menipis') {
      query += ' AND current_stock <= minimum_stock AND current_stock > 0';
    } else if (status === 'habis') {
      query += ' AND current_stock = 0';
    } else if (status === 'aman') {
      query += ' AND current_stock > minimum_stock';
    }
  }

  query += ' ORDER BY name ASC';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// GET product categories list (unique categories for filters)
app.get('/api/categories', (req, res) => {
  db.all('SELECT DISTINCT category FROM products ORDER BY category ASC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows.map(row => row.category).filter(Boolean));
  });
});

// GET single product by ID
app.get('/api/products/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(row);
  });
});

// POST new product
app.post('/api/products', (req, res) => {
  const { sku, name, category, unit, current_stock, minimum_stock, buy_price, sell_price, location } = req.body;

  if (!sku || !name || !category || !unit) {
    return res.status(400).json({ error: 'SKU, Name, Category, and Unit are required.' });
  }

  const query = `
    INSERT INTO products (sku, name, category, unit, current_stock, minimum_stock, buy_price, sell_price, location)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [
    sku.trim(),
    name.trim(),
    category.trim(),
    unit.trim(),
    current_stock || 0,
    minimum_stock || 0,
    buy_price || 0,
    sell_price || 0,
    location ? location.trim() : null
  ];

  db.run(query, params, function (err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed: products.sku')) {
        return res.status(400).json({ error: `Product with SKU "${sku}" already exists.` });
      }
      return res.status(500).json({ error: err.message });
    }

    const newProductId = this.lastID;

    // Create a transaction log if initial stock is > 0
    const initialStock = current_stock || 0;
    if (initialStock > 0) {
      const today = new Date().toISOString().split('T')[0];
      db.run(
        `INSERT INTO transactions (product_id, type, quantity, date, reason_or_supplier, unit_price, notes) VALUES (?, 'IN', ?, ?, 'Stok Awal', ?, 'Pendataan pertama')`,
        [newProductId, initialStock, today, buy_price || 0]
      );
    }

    res.status(201).json({ id: newProductId, ...req.body });
  });
});

// PUT update product
app.put('/api/products/:id', (req, res) => {
  const { sku, name, category, unit, minimum_stock, buy_price, sell_price, location } = req.body;
  const productId = req.params.id;

  if (!sku || !name || !category || !unit) {
    return res.status(400).json({ error: 'SKU, Name, Category, and Unit are required.' });
  }

  const query = `
    UPDATE products 
    SET sku = ?, name = ?, category = ?, unit = ?, minimum_stock = ?, buy_price = ?, sell_price = ?, location = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;
  const params = [
    sku.trim(),
    name.trim(),
    category.trim(),
    unit.trim(),
    minimum_stock || 0,
    buy_price || 0,
    sell_price || 0,
    location ? location.trim() : null,
    productId
  ];

  db.run(query, params, function (err) {
    if (err) {
      if (err.message.includes('UNIQUE constraint failed: products.sku')) {
        return res.status(400).json({ error: `Product with SKU "${sku}" already exists.` });
      }
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product updated successfully', id: productId });
  });
});

// DELETE product
app.delete('/api/products/:id', (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', [req.params.id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  });
});


// ==========================================
// 2. TRANSACTIONS ROUTE
// ==========================================

// GET transaction history
app.get('/api/transactions', (req, res) => {
  const { startDate, endDate, type, productId } = req.query;
  let query = `
    SELECT t.*, p.name as product_name, p.sku as product_sku, p.unit as product_unit
    FROM transactions t
    JOIN products p ON t.product_id = p.id
    WHERE 1=1
  `;
  const params = [];

  if (startDate) {
    query += ' AND t.date >= ?';
    params.push(startDate);
  }
  if (endDate) {
    query += ' AND t.date <= ?';
    params.push(endDate);
  }
  if (type && type !== 'All') {
    query += ' AND t.type = ?';
    params.push(type);
  }
  if (productId) {
    query += ' AND t.product_id = ?';
    params.push(productId);
  }

  query += ' ORDER BY t.date DESC, t.id DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// POST record new transaction (IN or OUT)
app.post('/api/transactions', (req, res) => {
  const { product_id, type, quantity, date, reason_or_supplier, notes } = req.body;

  if (!product_id || !type || !quantity || !date) {
    return res.status(400).json({ error: 'product_id, type, quantity, and date are required.' });
  }

  if (quantity <= 0) {
    return res.status(400).json({ error: 'Quantity must be greater than 0.' });
  }

  // Get current product details
  db.get('SELECT current_stock, buy_price, sell_price FROM products WHERE id = ?', [product_id], (err, product) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }

    const unitPrice = type === 'IN' ? product.buy_price : product.sell_price;

    // If OUT, check if stock is sufficient
    if (type === 'OUT' && product.current_stock < quantity) {
      return res.status(400).json({
        error: `Stok tidak mencukupi. Stok saat ini: ${product.current_stock}, Qty diminta: ${quantity}`
      });
    }

    // Begin database transaction using serialize
    db.serialize(() => {
      // 1. Insert transaction log
      const insertQuery = `
        INSERT INTO transactions (product_id, type, quantity, date, reason_or_supplier, unit_price, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      const txParams = [
        product_id,
        type,
        quantity,
        date,
        reason_or_supplier ? reason_or_supplier.trim() : null,
        unitPrice,
        notes ? notes.trim() : null
      ];

      db.run(insertQuery, txParams, function (err) {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        const transactionId = this.lastID;

        // 2. Update product stock
        const stockChange = type === 'IN' ? quantity : -quantity;
        const updateStockQuery = 'UPDATE products SET current_stock = current_stock + ? WHERE id = ?';

        db.run(updateStockQuery, [stockChange, product_id], (err) => {
          if (err) {
            // In a standard DBMS we would rollback. For simplicity here we assume the update succeeds or log critical failure.
            console.error('FAILED TO UPDATE STOCK after transaction:', err.message);
            return res.status(500).json({ error: 'Failed to update product stock: ' + err.message });
          }

          res.status(201).json({
            message: 'Transaction recorded successfully',
            transaction_id: transactionId,
            new_stock: product.current_stock + stockChange
          });
        });
      });
    });
  });
});


// ==========================================
// 3. DASHBOARD / METRICS ROUTE
// ==========================================
app.get('/api/dashboard/stats', (req, res) => {
  const stats = {
    totalSKUs: 0,
    totalStockValueBuy: 0,
    totalStockValueSell: 0,
    lowStockAlerts: 0,
    outOfStockAlerts: 0,
    monthlyIn: 0,
    monthlyOut: 0,
    recentTransactions: []
  };

  // Get products overview metrics
  db.all('SELECT current_stock, minimum_stock, buy_price, sell_price FROM products', [], (err, products) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    stats.totalSKUs = products.length;

    products.forEach(p => {
      stats.totalStockValueBuy += (p.current_stock * p.buy_price);
      stats.totalStockValueSell += (p.current_stock * p.sell_price);

      if (p.current_stock === 0) {
        stats.outOfStockAlerts += 1;
      } else if (p.current_stock <= p.minimum_stock) {
        stats.lowStockAlerts += 1;
      }
    });

    // Get current month transaction totals
    const now = new Date();
    const firstDayOfMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`;

    db.all(
      `SELECT type, SUM(quantity) as total FROM transactions WHERE date >= ? GROUP BY type`,
      [firstDayOfMonth],
      (err, txs) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        txs.forEach(tx => {
          if (tx.type === 'IN') stats.monthlyIn = tx.total;
          if (tx.type === 'OUT') stats.monthlyOut = tx.total;
        });

        // Get top 5 selling products
        db.all(
          `SELECT p.name as name, SUM(t.quantity) as value
           FROM transactions t
           JOIN products p ON t.product_id = p.id
           WHERE t.type = 'OUT'
           GROUP BY t.product_id
           ORDER BY value DESC
           LIMIT 5`,
          [],
          (err, topProducts) => {
            if (err) {
              return res.status(500).json({ error: err.message });
            }
            stats.topSelling = topProducts || [];

            // Get 5 recent transactions
            db.all(
              `SELECT t.*, p.name as product_name, p.sku as product_sku 
               FROM transactions t 
               JOIN products p ON t.product_id = p.id 
               ORDER BY t.date DESC, t.id DESC LIMIT 5`,
              [],
              (err, recentTx) => {
                if (err) {
                  return res.status(500).json({ error: err.message });
                }
                stats.recentTransactions = recentTx;
                res.json(stats);
              }
            );
          }
        );
      }
    );
  });
});

app.listen(PORT, () => {
  console.log(`Inventory Backend Server running on port ${PORT}`);
});

