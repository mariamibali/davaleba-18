import { data } from "/data.js";

// 1.
function stringChack(string) {
  return string === "";
}
// console.log(stringChack(""));

// 2.
function cost(price, exchangeRate) {
  return price * exchangeRate + " ლარი";
}
// console.log(cost(100, 2.5));

// 3.
function country(currency) {
  let countryName = "";
  switch (currency) {
    case "USD":
      countryName = "United States";
      break;
    case "GEL":
      countryName = "Georgia";
      break;
    case "EUR":
      countryName = "European Union";
      break;
    default:
      countryName = "Unknown Country";
  }
  return countryName;
}
// console.log(country("USD"));
// console.log(country("GEL"));
// console.log(country("EUR"));

function countryIf(currency) {
  let countryName = "";
  if (currency === "USD") {
    countryName = "United States";
  } else if (currency === "GEL") {
    countryName = "Georgia";
  } else if (currency === "EUR") {
    countryName = "European Union";
  } else {
    countryName = "Unknown Country";
  }
  return countryName;
}
// console.log(countryIf("USD"));
// console.log(countryIf("GEL"));
// console.log(countryIf("EUR"));

// 4.
function toLowerCase(string) {
  return string.toLowerCase();
}
// console.log(toLowerCase("MY NAME IS MARIAMI."));

// 5.
function greaterThan100(numbers) {
  const result = [];
  for (let i = 0; i < numbers.lenght; i++) {
    if (numbers[i] > 100) {
      result.push(numbers[i]);
    }
  }
  return result;
}
// console.log(greaterThan100([50, 120, 300, 80, 101]));

// 6.
function getCheapestProduct(products) {
  let cheapest = products[0];
  for (let i = 0; i < products.length; i++) {
    if (products[i].price < cheapest.price) {
      cheapest = products[i];
    }
  }
  return cheapest;
}
const cheapestProduct = getCheapestProduct(data.products);
// console.log(cheapestProduct);

// 7.
const products = [
  { id: "1", name: "Bread", price: 3 },
  { id: "2", name: "Milk", price: 4 },
  { id: "3", name: "Cheese", price: 10 },
];

function findById(array, id) {
  return array.find(function (item) {
    return item.id === id;
  });
}
// console.log(findById(products, "2"));
