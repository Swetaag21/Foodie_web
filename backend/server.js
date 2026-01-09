const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // body-parser not needed in modern Express

// Mock data (later replace with DB)
let orders = [];
let bookings = [];
let restaurants = [
  {
    id: 1,
    name: "Pizza Palace",
    menu: [
      { id: 1, name: "Margherita Pizza", price: 12 },
      { id: 2, name: "Pepperoni Pizza", price: 15 }
    ]
  },
  {
    id: 2,
    name: "Burger Joint",
    menu: [
      { id: 3, name: "Cheeseburger", price: 10 },
      { id: 4, name: "Veggie Burger", price: 11 }
    ]
  }
];

// Health check route
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// API routes
app.get("/api/restaurants", (req, res) => {
  res.json(restaurants);
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  const order = { id: orders.length + 1, ...req.body };
  orders.push(order);
  res.json(order);
});

app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

app.post("/api/bookings", (req, res) => {
  const booking = { id: bookings.length + 1, ...req.body };
  bookings.push(booking);
  res.json(booking);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
});
