let count = 0;
const timer = setInterval(() => {
  count += 1;
  console.log("Checking order status...", count);
  if (count === 4) {
    clearInterval(timer);
    console.log("Order Ready");
  }
}, 2000);
