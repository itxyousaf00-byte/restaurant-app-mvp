require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, MenuItem, Order, Reservation } = require("./models");

const { MONGO_URI, JWT_SECRET, PORT = 5000 } = process.env;
if (!MONGO_URI || !JWT_SECRET) throw new Error("Set MONGO_URI and JWT_SECRET in .env");

const app = express();
app.use(cors());
app.use(express.json());

const fail = (status, message) => Object.assign(new Error(message), { status });
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

const auth = (role) => (req, res, next) => {
  try {
    req.user = jwt.verify((req.headers.authorization || "").replace("Bearer ", ""), JWT_SECRET);
  } catch {
    return next(fail(401, "Login required"));
  }
  if (role && req.user.role !== role) return next(fail(403, "Not allowed"));
  next();
};

const session = (user) => ({
  token: jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: "7d" }),
  user: { id: user.id, name: user.name, email: user.email, role: user.role },
});

app.post("/api/auth/register", wrap(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || typeof password !== "string" || password.length < 8) throw fail(400, "Name, email and 8 character password required");
  if (await User.findOne({ email: String(email).toLowerCase() })) throw fail(409, "Email already registered");
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
}));

app.post("/api/auth/login", wrap(async (req, res) => {
  const user = await User.findOne({ email: String(req.body.email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(req.body.password), user.password))) throw fail(401, "Wrong email or password");
  res.json(session(user));
}));

app.get("/api/menu", wrap(async (req, res) => {
  const filter = req.query.category ? { category: String(req.query.category) } : {};
  res.json(await MenuItem.find(filter));
}));

app.post("/api/menu", auth("manager"), wrap(async (req, res) => {
  res.status(201).json(await MenuItem.create(req.body));
}));

app.patch("/api/menu/:id", auth("manager"), wrap(async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) throw fail(404, "Dish not found");
  res.json(item);
}));

app.delete("/api/menu/:id", auth("manager"), wrap(async (req, res) => {
  if (!(await MenuItem.findByIdAndDelete(req.params.id))) throw fail(404, "Dish not found");
  res.status(204).end();
}));

app.post("/api/orders", auth(), wrap(async (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items) || !items.length) throw fail(400, "Cart is empty");
  // Prices come from the database, never from the app
  const lines = [];
  for (const { menuItem, qty } of items) {
    const dish = await MenuItem.findById(menuItem);
    if (!dish || !dish.isAvailable || !Number.isInteger(qty) || qty < 1) throw fail(400, "Invalid item or quantity");
    lines.push({ menuItem: dish.id, name: dish.name, price: dish.price, qty });
  }
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const service = Math.round(subtotal * 0.05);
  const tax = Math.round(subtotal * 0.15);
  res.status(201).json(await Order.create({ user: req.user.id, items: lines, subtotal, service, tax, total: subtotal + service + tax }));
}));

app.get("/api/orders/my", auth(), wrap(async (req, res) => {
  res.json(await Order.find({ user: req.user.id }).sort("-createdAt"));
}));

app.get("/api/orders", auth("manager"), wrap(async (req, res) => {
  res.json(await Order.find().sort("-createdAt"));
}));

app.patch("/api/orders/:id/status", auth("manager"), wrap(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) throw fail(404, "Order not found");
  if (["Delivered", "Cancelled"].includes(order.status)) throw fail(400, "Order is already closed");
  order.status = req.body.status;
  res.json(await order.save());
}));

app.post("/api/reservations", auth(), wrap(async (req, res) => {
  const { date, time, tableNo, partySize } = req.body;
  res.status(201).json(await Reservation.create({ user: req.user.id, date, time, tableNo, partySize }));
}));

app.get("/api/reservations/my", auth(), wrap(async (req, res) => {
  res.json(await Reservation.find({ user: req.user.id }));
}));

app.use((err, req, res, next) => {
  let status = err.status || 500;
  if (err.name === "ValidationError" || err.name === "CastError") status = 400;
  if (err.code === 11000) status = 409;
  if (status === 500) console.error(err);
  res.status(status).json({ message: err.code === 11000 ? "Already taken" : status === 500 ? "Server error" : err.message });
});

mongoose.connect(MONGO_URI).then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)));
