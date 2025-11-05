import React, { useEffect, useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // Fetch items from backend
  const fetchItems = async () => {
    try {
      const res = await fetch("http://localhost:5000/items");
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async () => {
    if (!name || !price || !quantity) {
      alert("Fill all fields");
      return;
    }
    const newItem = { name, price: Number(price), quantity: Number(quantity) };
    try {
      const res = await fetch("http://localhost:5000/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem),
      });
      if (res.ok) fetchItems();
      setName(""); setPrice(""); setQuantity("");
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  return (
    <div style={{ textAlign: "center", margin: 20 }}>
      <h1>📦 Stationery Shop Stock Management</h1>

      <div style={{ marginBottom: 20 }}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Price" type="number" value={price} onChange={e => setPrice(e.target.value)} />
        <input placeholder="Quantity" type="number" value={quantity} onChange={e => setQuantity(e.target.value)} />
        <button onClick={addItem} style={{ marginLeft: 8 }}>Add Item</button>
      </div>

      <table border="1" cellPadding="8" style={{ margin: "0 auto" }}>
        <thead>
          <tr><th>Name</th><th>Price</th><th>Quantity</th></tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr><td colSpan="3">No items found</td></tr>
          ) : (
            items.map((it, i) => (
              <tr key={i}>
                <td>{it.name}</td>
                <td>{it.price}</td>
                <td>{it.quantity}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
