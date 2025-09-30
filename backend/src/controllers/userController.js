import bcrypt from 'bcryptjs';
import { getDatabase } from '../config/database.js';
import { generateToken } from '../middleware/auth.js';

export const register = async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;
    const db = getDatabase();

    // Check if user already exists
    const existingUser = await db.get('SELECT id FROM users WHERE email = ?', [email]);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const result = await db.run(
      'INSERT INTO users (email, password, name, phone) VALUES (?, ?, ?, ?)',
      [email, hashedPassword, name, phone]
    );

    const userId = result.lastID;

    // Create initial transaction for welcome bonus
    await db.run(
      'INSERT INTO transactions (user_id, type, amount, description) VALUES (?, ?, ?, ?)',
      [userId, 'topup', 100000, 'Welcome bonus']
    );

    // Update user balance
    await db.run('UPDATE users SET balance = balance + ? WHERE id = ?', [100000, userId]);

    const token = generateToken(userId);

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: userId,
        email,
        name,
        phone,
        balance: 100000,
        currency: 'IDR'
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = getDatabase();

    // Find user
    const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken(user.id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        phone: user.phone,
        balance: user.balance,
        currency: user.currency
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getProfile = async (req, res) => {
  try {
    const db = getDatabase();
    const userId = req.user.id;

    // Get user profile
    const user = await db.get(
      'SELECT id, email, name, phone, balance, currency, created_at FROM users WHERE id = ?',
      [userId]
    );

    // Get recent transactions
    const transactions = await db.all(
      'SELECT id, type, amount, description, status, created_at as date FROM transactions WHERE user_id = ? ORDER BY created_at DESC LIMIT 10',
      [userId]
    );

    res.json({
      ...user,
      transactions: transactions.map(tx => ({
        ...tx,
        date: tx.date.split('T')[0] // Format date as YYYY-MM-DD
      }))
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const topUpBalance = async (req, res) => {
  try {
    const { amount, currency } = req.body;
    const db = getDatabase();
    const userId = req.user.id;

    if (amount <= 0) {
      return res.status(400).json({ error: 'Amount must be positive' });
    }

    // Create transaction record
    await db.run(
      'INSERT INTO transactions (user_id, type, amount, description) VALUES (?, ?, ?, ?)',
      [userId, 'topup', amount, `Top up via ${currency}`]
    );

    // Update user balance
    await db.run('UPDATE users SET balance = balance + ? WHERE id = ?', [amount, userId]);

    // Get updated balance
    const user = await db.get('SELECT balance FROM users WHERE id = ?', [userId]);

    res.json({
      message: 'Balance topped up successfully',
      newBalance: user.balance
    });
  } catch (error) {
    console.error('Top up error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};