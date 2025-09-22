const mysql = require('mysql2');
require('dotenv').config();

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'pattasuwala',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Initialize database tables
const initDatabase = async () => {
  try {
    // Users table
    await pool.promise().execute(`CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(50) DEFAULT 'admin'
    )`);

    // Categories table
    await pool.promise().execute(`CREATE TABLE IF NOT EXISTS categories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      disabled BOOLEAN DEFAULT 0
    )`);

    // Products table
    await pool.promise().execute(`CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      price DECIMAL(10,2) NOT NULL,
      image TEXT,
      category_id INT,
      stock INT DEFAULT 10,
      FOREIGN KEY (category_id) REFERENCES categories (id)
    )`);

    // Orders table
    await pool.promise().execute(`CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      customer_name VARCHAR(255) NOT NULL,
      customer_email VARCHAR(255) NOT NULL,
      customer_phone VARCHAR(20) NOT NULL,
      customer_address TEXT,
      total DECIMAL(10,2) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    // Order items table
    await pool.promise().execute(`CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT,
      product_id INT,
      quantity INT,
      price DECIMAL(10,2),
      FOREIGN KEY (order_id) REFERENCES orders (id),
      FOREIGN KEY (product_id) REFERENCES products (id)
    )`);

    // Add stock column if it doesn't exist
    try {
      await pool.promise().execute(`ALTER TABLE products ADD COLUMN stock INT DEFAULT 10`);
    } catch (err) {
      // Column already exists, ignore error
    }

    // Add address column to orders if it doesn't exist
    try {
      await pool.promise().execute(`ALTER TABLE orders ADD COLUMN customer_address TEXT`);
    } catch (err) {
      // Column already exists, ignore error
    }

    // Insert admin user
    const [userRows] = await pool.promise().execute("SELECT COUNT(*) as count FROM users");
    if (userRows[0].count === 0) {
      await pool.promise().execute("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", 
        ['KaruppasC', 'Nattu@2025$', 'admin']);
    }

    // Insert sample data
    const [rows] = await pool.promise().execute("SELECT COUNT(*) as count FROM categories");
    if (rows[0].count === 0) {
      const categories = [
        ['Shop A', 'Premium Crackers Collection'],
        ['Shop B', 'Family Pack Crackers'],
        ['Shop C', 'Kids Special Crackers'],
        ['Shop D', 'Festival Celebration Pack'],
        ['Shop E', 'Professional Display Crackers']
      ];

      for (const [name, desc] of categories) {
        await pool.promise().execute("INSERT INTO categories (name, description) VALUES (?, ?)", [name, desc]);
      }

      const products = [
        // Shop A - Premium
        ['Premium Sparklers', 50, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Premium+Sparklers', 1, 15],
        ['Gold Rockets', 200, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Gold+Rockets', 1, 10],
        ['Diamond Flower Pot', 150, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Diamond+Flower+Pot', 1, 8],
        
        // Shop B - Family Pack
        ['Family Sparklers Pack', 80, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Family+Sparklers', 2, 20],
        ['Home Celebration Kit', 120, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Home+Kit', 2, 12],
        ['Evening Delight Pack', 100, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Evening+Pack', 2, 18],
        
        // Shop C - Kids Special
        ['Safe Sparklers', 25, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Safe+Sparklers', 3, 25],
        ['Color Wheels', 40, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Color+Wheels', 3, 15],
        ['Mini Flower Pots', 35, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Mini+Flower+Pots', 3, 20],
        
        // Shop D - Festival Pack
        ['Diwali Special Mix', 300, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Diwali+Mix', 4, 5],
        ['Festival Rockets', 250, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Festival+Rockets', 4, 8],
        ['Celebration Combo', 400, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Celebration+Combo', 4, 3],
        
        // Shop E - Professional
        ['Sky Thunder', 500, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Sky+Thunder', 5, 2],
        ['Multi Shot Aerial', 800, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Multi+Shot', 5, 1],
        ['Grand Finale Pack', 1000, 'https://via.placeholder.com/200x150/ff6b35/ffffff?text=Grand+Finale', 5, 1]
      ];

      for (const [name, price, image, categoryId, stock] of products) {
        await pool.promise().execute("INSERT INTO products (name, price, image, category_id, stock) VALUES (?, ?, ?, ?, ?)", 
               [name, price, image, categoryId, stock]);
      }
    }
  } catch (error) {
    console.error('Database initialization error:', error.message);
  }
};

// Initialize database on startup
initDatabase();

module.exports = pool;