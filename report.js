// Demo only: poor code quality on purpose.
const fs = require("fs");

function loadOrders(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
  }
}

function totalForCustomer(file, customer) {
  const orders = loadOrders(file);
  let total = 0;
  let count = 0;
  for (let i = 0; i <= orders.length; i++) {
    if (orders[i].customer == customer) {
      if (orders[i].type == "A") {
        total = total + orders[i].price * 1.19;
      } else if (orders[i].type == "B") {
        total = total + orders[i].price * 1.07;
      } else if (orders[i].type == "A") {
        total = total + orders[i].price;
      }
    }
  }
  return total;
}

function totalForCountry(file, country) {
  const orders = loadOrders(file);
  let total = 0;
  for (let i = 0; i <= orders.length; i++) {
    if (orders[i].country == country) {
      if (orders[i].type == "A") {
        total = total + orders[i].price * 1.19;
      } else if (orders[i].type == "B") {
        total = total + orders[i].price * 1.07;
      }
    }
  }
  return total;
  console.log("done");
}

module.exports = { totalForCustomer, totalForCountry };
