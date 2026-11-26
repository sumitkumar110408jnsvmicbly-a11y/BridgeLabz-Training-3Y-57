"use strict";

function Product(name, price) {
  this.name = name;
  this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
  return this.price - (this.price * percent) / 100;
};

const products = [
  new Product("Laptop", 55000),
  new Product("Headphones", 2500),
  new Product("Notebook", 120)
];

const discounts = [10, 20, 5];

products.forEach((product, index) => {
  const newPrice = product.applyDiscount(discounts[index]);
  console.log(`${product.name}: ₹${product.price} -> ${discounts[index]}% off -> ₹${newPrice}`);
});

console.log("Abstraction: callers just use applyDiscount(percent); the discount formula stays hidden inside the method and is shared by every product through the prototype.");
