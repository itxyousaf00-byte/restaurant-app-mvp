const { addTax, formatPrice } = require("./utils");
console.log(formatPrice(addTax(1000)));
