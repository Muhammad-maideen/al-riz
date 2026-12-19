import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors());
app.use(express.json());

// Customer Registration Schema
const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, unique: true, trim: true },
    address: { type: String, default: '', trim: true },
    location: { type: mongoose.Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
);

const Customer = mongoose.model('Customer', customerSchema);

// Order Schema
const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, default: '' },
      location: { type: mongoose.Schema.Types.Mixed, default: null },
    },
    items: { type: Array, required: true },
    totalItems: { type: Number, required: true },
    grandTotal: { type: Number, required: true },
    status: { type: String, default: 'Pending' },
  },
  { timestamps: true }
);

const Order = mongoose.model('Order', orderSchema);

// Root Status
app.get('/', (req, res) => {
  res.json({
    ok: mongoose.connection.readyState === 1,
    message: 'Al-Riz Biriyani API is running',
    database: mongoose.connection.name || 'alriz_biriyani',
    endpoints: ['/api/health', '/api/customers/register', '/api/orders'],
  });
});

// Health Check
app.get('/api/health', (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.json({
    ok: isConnected,
    dbState: mongoose.connection.readyState,
    database: mongoose.connection.name || 'alriz_biriyani',
  });
});

// Register or Update Customer
app.post('/api/customers/register', async (req, res) => {
  try {
    const { name, phone, address, location } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ error: 'Name and phone are required' });
    }
    const customer = await Customer.findOneAndUpdate(
      { phone: phone.trim() },
      { name: name.trim(), phone: phone.trim(), address: address || '', location: location || null },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    res.json({ ok: true, customer });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create Order
app.post('/api/orders', async (req, res) => {
  try {
    const { orderId, customer, items, totalItems, grandTotal } = req.body;
    if (!orderId || !customer?.name || !customer?.phone || !Array.isArray(items)) {
      return res.status(400).json({ error: 'Invalid order payload' });
    }

    await Customer.findOneAndUpdate(
      { phone: customer.phone.trim() },
      {
        name: customer.name.trim(),
        phone: customer.phone.trim(),
        address: customer.address || '',
        location: customer.location || null,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const order = await Order.create({
      orderId,
      customer,
      items,
      totalItems,
      grandTotal,
    });
    res.status(201).json({ ok: true, order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List Orders
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).limit(50);
    res.json({ ok: true, orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function startServer() {
  if (!MONGO_URI) {
    console.error('Missing MONGO_URI in .env');
    process.exit(1);
  }
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB Atlas:', mongoose.connection.name);
    app.listen(PORT, () => {
      console.log(`API server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
}

startServer();
