require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { User, MenuItem } = require("./models");
const menu = require("./menu-seed.json");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await MenuItem.deleteMany({});
  await MenuItem.insertMany(menu);
  const email = process.env.MANAGER_EMAIL;
  await User.updateOne({ email }, { name: "Manager", email, role: "manager", password: await bcrypt.hash(process.env.MANAGER_PASSWORD, 10) }, { upsert: true });
  console.log("Seeded", menu.length, "dishes and the manager account");
  await mongoose.disconnect();
})();
