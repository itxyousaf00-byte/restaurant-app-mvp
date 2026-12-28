const { menu, user } = require("./data");
const BASE_URL = "http://192.168.1.15:5000";
const id = "m3";
console.log(`${BASE_URL}/api/menu/${id}`);
menu.forEach((d) => console.log(d.name, d.available ? "Add to cart" : "Unavailable"));
console.log(user.address?.city); // undefined
try { console.log(user.address.city); } catch (e) { console.log(e.message); }
const line = { qty: 0 };
console.log(line.qty ?? 1);       // 0
console.log(line.qty || 1);       // 1
console.log(line.note ?? "none"); // none
console.log(line.note || "none"); // none
