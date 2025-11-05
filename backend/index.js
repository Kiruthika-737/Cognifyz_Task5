import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample stationery items (for demo)
let items = [
  { id: 1, name: "Pen", price: 10, quantity: 50 },
  { id: 2, name: "Notebook", price: 30, quantity: 20 },
  { id: 3, name: "Pencil", price: 5, quantity: 100 }
];

// Root route
app.get("/", (req, res) => {
  res.send("✅ Backend Server is Running Successfully!");
});

// Get all items
app.get("/items", (req, res) => {
  res.json(items);
});

// Add new item
app.post("/items", (req, res) => {
  const { name, price, quantity } = req.body;
  const newItem = {
    id: items.length + 1,
    name,
    price,
    quantity
  };
  items.push(newItem);
  res.json({ message: "Item added successfully", newItem });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend Server is Running Successfully on port ${PORT}`);
});
