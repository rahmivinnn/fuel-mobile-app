import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db = null;

export const initDatabase = async () => {
  try {
    db = await open({
      filename: path.join(__dirname, '../../data/fuel_delivery.db'),
      driver: sqlite3.Database
    });

    // Create tables
    await createTables();
    console.log('Database initialized successfully');
    return db;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

export const getDatabase = () => {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
};

const createTables = async () => {
  // Users table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT,
      balance REAL DEFAULT 0,
      currency TEXT DEFAULT 'IDR',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Countries table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS countries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      currency TEXT NOT NULL,
      flag TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Fuel types table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS fuel_types (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      country_code TEXT NOT NULL,
      fuel_id TEXT NOT NULL,
      name TEXT NOT NULL,
      price REAL NOT NULL,
      available BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(country_code, fuel_id)
    )
  `);

  // Orders table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      fuel_type TEXT NOT NULL,
      quantity REAL NOT NULL,
      total_amount REAL NOT NULL,
      currency TEXT NOT NULL,
      delivery_address TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `);

  // Transactions table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      amount REAL NOT NULL,
      description TEXT,
      status TEXT DEFAULT 'completed',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )
  `);

  // Insert initial data
  await insertInitialData();
};

const insertInitialData = async () => {
  // Insert countries
  const countries = [
    { code: 'US', name: 'United States', currency: 'USD', flag: '🇺🇸' },
    { code: 'ID', name: 'Indonesia', currency: 'IDR', flag: '🇮🇩' },
    { code: 'GB', name: 'United Kingdom', currency: 'GBP', flag: '🇬🇧' },
    { code: 'JP', name: 'Japan', currency: 'JPY', flag: '🇯🇵' },
    { code: 'DE', name: 'Germany', currency: 'EUR', flag: '🇩🇪' },
    { code: 'AU', name: 'Australia', currency: 'AUD', flag: '🇦🇺' },
    { code: 'SG', name: 'Singapore', currency: 'SGD', flag: '🇸🇬' }
  ];

  for (const country of countries) {
    await db.run(
      'INSERT OR IGNORE INTO countries (code, name, currency, flag) VALUES (?, ?, ?, ?)',
      [country.code, country.name, country.currency, country.flag]
    );
  }

  // Insert fuel types
  const fuelTypes = [
    // US fuels
    { country_code: 'US', fuel_id: 'regular', name: 'Regular Unleaded', price: 3.5 },
    { country_code: 'US', fuel_id: 'plus', name: 'Plus', price: 3.8 },
    { country_code: 'US', fuel_id: 'premium', name: 'Premium', price: 4.2 },
    { country_code: 'US', fuel_id: 'diesel', name: 'Diesel', price: 3.7 },
    
    // Indonesia fuels
    { country_code: 'ID', fuel_id: 'pertalite', name: 'Pertalite', price: 10000 },
    { country_code: 'ID', fuel_id: 'pertamax', name: 'Pertamax', price: 13500 },
    { country_code: 'ID', fuel_id: 'solar', name: 'Solar', price: 6800 },
    { country_code: 'ID', fuel_id: 'premium', name: 'Premium', price: 9000 },
    
    // UK fuels
    { country_code: 'GB', fuel_id: 'unleaded', name: 'Unleaded', price: 1.45 },
    { country_code: 'GB', fuel_id: 'premium_unleaded', name: 'Premium Unleaded', price: 1.55 },
    { country_code: 'GB', fuel_id: 'diesel', name: 'Diesel', price: 1.5 },
    
    // Germany fuels
    { country_code: 'DE', fuel_id: 'e10', name: 'Diesel E10', price: 1.75 },
    { country_code: 'DE', fuel_id: 'e5', name: 'Super E5', price: 1.85 },
    { country_code: 'DE', fuel_id: 'diesel', name: 'Diesel', price: 1.65 }
  ];

  for (const fuel of fuelTypes) {
    await db.run(
      'INSERT OR IGNORE INTO fuel_types (country_code, fuel_id, name, price) VALUES (?, ?, ?, ?)',
      [fuel.country_code, fuel.fuel_id, fuel.name, fuel.price]
    );
  }
};