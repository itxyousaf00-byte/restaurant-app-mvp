const addTax = (amount) => amount + amount * 0.16;
const formatPrice = (p, cur = "Rs.") => `${cur} ${p}`;
module.exports = { addTax, formatPrice };
