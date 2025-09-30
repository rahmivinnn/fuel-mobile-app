import { getDatabase } from '../config/database.js';

export const createOrder = async (req, res) => {
  try {
    const { fuelType, quantity, totalAmount, currency, deliveryAddress } = req.body;
    const db = getDatabase();
    const userId = req.user.id;

    // Validate input
    if (!fuelType || !quantity || !totalAmount || !currency) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (quantity <= 0 || totalAmount <= 0) {
      return res.status(400).json({ error: 'Quantity and amount must be positive' });
    }

    // Check user balance
    const user = await db.get('SELECT balance FROM users WHERE id = ?', [userId]);
    if (user.balance < totalAmount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    // Create order
    const result = await db.run(
      'INSERT INTO orders (user_id, fuel_type, quantity, total_amount, currency, delivery_address) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, fuelType, quantity, totalAmount, currency, deliveryAddress]
    );

    const orderId = result.lastID;

    // Deduct amount from user balance
    await db.run('UPDATE users SET balance = balance - ? WHERE id = ?', [totalAmount, userId]);

    // Create transaction record
    await db.run(
      'INSERT INTO transactions (user_id, type, amount, description) VALUES (?, ?, ?, ?)',
      [userId, 'order', -totalAmount, `Fuel purchase - ${fuelType} ${quantity}L`]
    );

    res.status(201).json({
      message: 'Order created successfully',
      order: {
        id: orderId,
        fuelType,
        quantity,
        totalAmount,
        currency,
        deliveryAddress,
        status: 'pending'
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getOrders = async (req, res) => {
  try {
    const db = getDatabase();
    const userId = req.user.id;

    const orders = await db.all(
      'SELECT id, fuel_type, quantity, total_amount, currency, delivery_address, status, created_at FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const db = getDatabase();
    const userId = req.user.id;

    const order = await db.get(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const db = getDatabase();
    const userId = req.user.id;

    const validStatuses = ['pending', 'confirmed', 'in_progress', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const result = await db.run(
      'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?',
      [status, id, userId]
    );

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order status updated successfully' });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};