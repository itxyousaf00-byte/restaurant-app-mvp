const { cart } = require("./data");
console.log(0 == "0", 0 === "0", null == undefined, null === undefined, "" == 0);
console.log(Boolean([]), Boolean(""), Boolean("0"), Boolean(NaN));
const isCartEmpty = (cart) => cart.length === 0;
console.log(isCartEmpty([]), isCartEmpty(cart));
// if (cart) is wrong because an empty array is truthy.
