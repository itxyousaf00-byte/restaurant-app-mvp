const { menu } = require("./data");
const getMenu = (shouldFail) =>
  new Promise((resolve, reject) => {
    setTimeout(() => (shouldFail ? reject(new Error("Server not reachable")) : resolve(menu)), 1000);
  });
async function loadMenu(shouldFail) {
  try {
    const dishes = await getMenu(shouldFail);
    console.log(dishes.length);
  } catch (err) {
    console.log(err.message);
  } finally {
    console.log("Hide spinner");
  }
}
loadMenu(false);
loadMenu(true);
