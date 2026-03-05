const express = require("express");
const app = express();
app.use(express.json());

let items = [
  { id: 1, name: "Book" },
  { id: 2, name: "Laptop" },
  { id: 3, name: "Phone" },
  { id: 4, name: "Headphones" },
  { id: 5, name: "Headphones" },
  { id: 6, name: "Charger" }
];
let nextId = 7;

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }
  const newItem = { id: nextId++, name };
  items.push(newItem);
  res.status(201).json({ message: "Item added", item: newItem });
});

app.get("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }
  res.json(item);
});

app.listen(8084, (err) => {
  if (err) {
    console.error("Failed to start server on port 8084:", err.message);
    process.exit(1);
  }
  console.log("Item Service running on 8084");
});