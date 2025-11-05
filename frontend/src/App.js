import React, { useState, useEffect } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  // ✅ Fetch items from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/items")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("Error fetching items:", err));
  }, []);

  // ✅ Handle form submit to add item
  const handleAddItem = (e) => {
    e.preventDefault();

    const newItem = {
      name,
      price: parseFloat(price),
      quantity: parseInt(quantity)
    };

    fetch("http://localhost:5000/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem)
    })
      .then((res) => res.json())
      .then((data) => {
        setItems([...items, data]); // update list
        setName("");
        setPrice("");
        setQuantity("");
      })
      .catch((err) => console.error("Error adding item:", err));
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>📦 Stationery Stock</h2>

      {/* Display items */}
      <table border="1" cellPadding="8" style={{ marginBottom: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {items.length > 0 ? (
            items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.quantity}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No items available</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Add new item */}
      <form onSubmit={handleAddItem}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}

export default App;
