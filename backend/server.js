const express = require('express');
const cors = require('cors');
const session = require('express-session');
const nodemailer = require('nodemailer');
const twilio = require('twilio');
require('dotenv').config();

const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'pattasuwala-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Set to true in production with HTTPS
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Email configuration
let emailTransporter;
if (process.env.EMAIL_USER !== 'test@example.com') {
  emailTransporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
}

// Twilio configuration
let twilioClient;
if (process.env.TWILIO_SID !== 'test' && process.env.TWILIO_TOKEN !== 'test') {
  twilioClient = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
}

// Session authentication middleware
const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    next();
  } else {
    res.status(401).json({ error: 'Authentication required' });
  }
};

// Admin authentication middleware
const requireAdmin = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ error: 'Admin access required' });
  }
};

// Login API
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  db.execute("SELECT * FROM users WHERE username = ? AND password = ?", [username, password], (err, rows) => {
    if (err) {
      res.status(500).json({ success: false, message: 'Database error' });
      return;
    }
    
    if (rows.length > 0) {
      const user = { username: rows[0].username, role: rows[0].role };
      req.session.user = user;
      res.json({ success: true, message: 'Login successful', user });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });
});

// Logout API
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      res.status(500).json({ success: false, message: 'Logout failed' });
    } else {
      res.clearCookie('connect.sid');
      res.json({ success: true, message: 'Logged out successfully' });
    }
  });
});

// Check session API
app.get('/api/session', (req, res) => {
  if (req.session && req.session.user) {
    res.json({ authenticated: true, user: req.session.user });
  } else {
    res.json({ authenticated: false });
  }
});

// Customer Routes (public)
app.get('/api/categories', (req, res) => {
  db.execute("SELECT * FROM categories", (err, rows) => { //WHERE disabled = 0
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get all products
app.get('/api/products', (req, res) => {
  db.execute("SELECT * FROM products", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// get all the products items 
app.get('/api/products/:categoryId', (req, res) => {
  const categoryId = req.params.categoryId;
  db.execute("SELECT * FROM products WHERE category_id = ? AND stock > 0", [categoryId], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.post('/api/orders', async (req, res) => {
  const { customer, items, total } = req.body;
  
  try {
    // Insert order
    db.execute(
      "INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, total) VALUES (?, ?, ?, ?, ?)",
      [customer.name, customer.email, customer.phone, customer.address, total],
      function(err, result) {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        
        const orderId = result.insertId;
        
        // Insert order items and update stock
        items.forEach(item => {
          db.execute(
            "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
            [orderId, item.id, item.quantity, item.price]
          );
          
          // Update stock
          db.execute(
            "UPDATE products SET stock = stock - ? WHERE id = ?",
            [item.quantity, item.id]
          );
        });
        
        // Check and disable catalogs with any zero stock products
        setTimeout(() => {
          db.execute(`
            UPDATE categories SET disabled = 1 
            WHERE id IN (
              SELECT DISTINCT category_id FROM products WHERE stock = 0
            )
          `);
        }, 1000);
        
        // Send email
        const emailContent = `
          Dear ${customer.name},
          
          Your order has been confirmed!
          
          Order Details:
          ${items.map(item => `${item.name} x ${item.quantity} - ₹${item.price * item.quantity}`).join('\n')}
          
          Total: ₹${total}
          
          Thank you for shopping with PattasuWala!
        `;
        
        // Send email (skip if test mode)
        if (process.env.EMAIL_USER !== 'test@example.com') {
          emailTransporter.sendMail({
            from: process.env.EMAIL_USER,
            to: customer.email,
            subject: 'Order Confirmation - PattasuWala',
            text: emailContent
          }).then(() => {
            console.log('Email sent to:', customer.email);
          }).catch(err => {
            console.error('Email error:', err.message);
          });
        } else {
          console.log('TEST MODE: Email would be sent to:', customer.email);
        }
        
        // Send SMS (skip if test mode)
        if (process.env.TWILIO_SID !== 'test' && process.env.TWILIO_TOKEN !== 'test') {
          twilioClient.messages.create({
            body: `PattasuWala: Your order of ₹${total} has been confirmed. Thank you!`,
            from: process.env.TWILIO_PHONE,
            to: customer.phone
          }).then(() => {
            console.log('SMS sent to:', customer.phone);
          }).catch(err => {
            console.error('SMS error:', err.message);
          });
        } else {
          console.log('TEST MODE: SMS would be sent to:', customer.phone);
        }
        
        res.json({ success: true, orderId });
      }
    );
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin Routes (protected)
app.get('/api/admin/categories', requireAdmin, (req, res) => {
  db.execute("SELECT * FROM categories", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.get('/api/admin/products/:categoryId', requireAdmin, (req, res) => {
  const categoryId = req.params.categoryId;
  db.execute("SELECT * FROM products WHERE category_id = ?", [categoryId], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.get('/api/admin/orders', requireAdmin, (req, res) => {
  db.execute(`
    SELECT o.*, GROUP_CONCAT(CONCAT(p.name, ' x', oi.quantity) SEPARATOR ', ') as items
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN products p ON oi.product_id = p.id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});