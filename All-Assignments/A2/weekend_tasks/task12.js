const { menu } = require("./data");
const getMenu = (shouldFail) =>
  new Promise((resolve, reject) => {
    setTimeout(() => (shouldFail ? reject(new Error("Server not reachable")) : resolve(menu)), 1000);
  });
[false, true].forEach((fail) => {
  getMenu(fail)
    .then((dishes) => console.log(dishes.length))
    .catch((err) => console.log(err.message))
    .finally(() => console.log("Hide spinner"));
});
