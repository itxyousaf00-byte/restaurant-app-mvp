const wait = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
const fakeMenu = () => wait(2000, "menu");
const fakeOrders = () => wait(3000, "orders");
async function main() {
  console.time("one by one");
  await fakeMenu();
  await fakeOrders();
  console.timeEnd("one by one");
  console.time("together");
  const [m, o] = await Promise.all([fakeMenu(), fakeOrders()]);
  console.timeEnd("together");
  console.log(m, o);
}
main();
