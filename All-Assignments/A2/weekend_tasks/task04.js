const { menu } = require("./data");
const markUnavailable = (menu, id) =>
  menu.map((item) => (item._id === id ? { ...item, available: false } : item));
console.log(markUnavailable(menu, "m1"));
console.log(menu);
