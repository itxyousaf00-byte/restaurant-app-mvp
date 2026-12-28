const order = { tableNo: 4, items: [{ menuItem: "m1", qty: 2 }], note: undefined, print: () => "hello", createdAt: new Date("2026-10-14T09:00:00Z") };
const text = JSON.stringify(order);
console.log(text); // note and print are dropped, the date becomes a string
const back = JSON.parse(text);
console.log(typeof back.createdAt, back.items[0].qty); // string 2
// JSON.parse("{name: 'Raita'}") fails: JSON needs double quotes on keys and strings.
console.log(JSON.parse('{"name": "Raita"}'));
