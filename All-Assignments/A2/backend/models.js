const { Schema, model } = require("mongoose");
const opts = { timestamps: true };

const User = model("User", new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["customer", "manager"], default: "customer" },
}, opts));

const MenuItem = model("MenuItem", new Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  image: String,
  isSpecial: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
}, opts));

const Order = model("Order", new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  items: [{ menuItem: { type: Schema.Types.ObjectId, ref: "MenuItem" }, name: String, price: Number, qty: { type: Number, min: 1 } }],
  subtotal: Number, service: Number, tax: Number, total: Number,
  status: { type: String, enum: ["Pending", "Preparing", "Ready", "Delivered", "Cancelled"], default: "Pending" },
}, opts));

const reservation = new Schema({
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  tableNo: { type: Number, required: true },
  partySize: { type: Number, required: true, min: 1 },
}, opts);
reservation.index({ date: 1, time: 1, tableNo: 1 }, { unique: true });

module.exports = { User, MenuItem, Order, Reservation: model("Reservation", reservation) };
