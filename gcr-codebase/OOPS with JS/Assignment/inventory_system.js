"use strict";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 55000, stock: 5 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2500, stock: 3 },
  { id: 3, name: "T-Shirt", category: "Fashion", price: 800, stock: 40 },
  { id: 4, name: "Jeans", category: "Fashion", price: 1800, stock: 2 },
  { id: 5, name: "Notebook", category: "Stationery", price: 120, stock: 100 },
  { id: 6, name: "Pen Pack", category: "Stationery", price: 60, stock: 4 }
];

const LOW_STOCK_LIMIT = 5;

function getLowStockProducts() {
  return products.filter(product => product.stock <= LOW_STOCK_LIMIT);
}

function sortProductsByPrice() {
  return [...products].sort((a, b) => a.price - b.price);
}

function calculateTotalInventoryValue() {
  return products.reduce((total, product) => total + product.price * product.stock, 0);
}

function groupByCategory() {
  return products.reduce((groups, product) => {
    if (!groups[product.category]) {
      groups[product.category] = [];
    }
    groups[product.category].push(product.name);
    return groups;
  }, {});
}

console.log(`Low stock products (stock <= ${LOW_STOCK_LIMIT}):`);
console.table(getLowStockProducts());

console.log("Products sorted by price (low to high):");
console.table(sortProductsByPrice().map(({ name, price }) => ({ name, price })));

console.log(`Total inventory value: ₹${calculateTotalInventoryValue()}`);

console.log("Products grouped by category:");
console.log(groupByCategory());
