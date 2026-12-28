const { cart } = require("./data");
const { addTax } = require("./utils");
// 0 + 1450*2 = 2900; 2900 + 150*3 = 3350; 3350 + 60*4 = 3590
const total = cart.reduce((sum, l) => sum + l.price * l.qty, 0);
console.log("Total:", total);
console.log("With 16% tax:", addTax(total).toFixed(2));
