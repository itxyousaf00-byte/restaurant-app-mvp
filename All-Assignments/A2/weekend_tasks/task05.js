const { menu } = require("./data");
console.log(menu.map((d) => d.name));
console.log(menu.filter((d) => d.available));
console.log(menu.find((d) => d._id === "m5"));
console.log(menu.find((d) => d._id === "m99")); // undefined
console.log(menu.some((d) => d.price > 2000));
console.log(menu.filter((d) => d.available && d.category === "Mains").map((d) => d.name));
menu.forEach((d) => console.log(`${d.name}: Rs. ${d.price}`));
