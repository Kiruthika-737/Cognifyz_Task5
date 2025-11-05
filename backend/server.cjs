const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let items = [
  { id: 1, name: 'Pen', price: 10, quantity: 50 },
  { id: 2, name: 'Notebook', price: 30, quantity: 20 },
  { id: 3, name: 'Pencil', price: 5, quantity: 100 }
];

// Default route
app.get('/', (req, res) => {
  res.send('Backend server is running');
});

// Get all items (API route)
app.get('/api/items', (req, res) => {
  res.json(items);
});

// Add a new item (API route)
app.post('/api/items', (req, res) => {
  const { name, price, quantity } = req.body;
  if (!name || price === undefined || quantity === undefined) {
    return res.status(400).json({ message: 'Invalid data' });
  }
  const newItem = { id: items.length + 1, name, price, quantity };
  items.push(newItem);
  res.status(201).json(newItem);
});

// ✅ Additional route to test directly in browser
app.get('/items', (req, res) => {
  res.json(items);
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log('✅ Server running on http://localhost:' + PORT);
});
