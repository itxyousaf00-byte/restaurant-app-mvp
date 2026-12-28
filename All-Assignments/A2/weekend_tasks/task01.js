function addTax(amount) { return amount + amount * 0.16; }
const addTax2 = (amount) => amount + amount * 0.16;
const lineTotal = (price, qty) => { return price * qty; };
const formatPrice = (p, cur = "Rs.") => `${cur} ${p}`;
console.log(addTax(1000));
console.log(addTax2(1000));
console.log(lineTotal(150, 3));
console.log(formatPrice(500));
console.log(formatPrice(500, "PKR"));
