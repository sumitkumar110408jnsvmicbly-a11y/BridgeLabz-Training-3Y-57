"use strict";

const menu = [
  { item: "Burger", price: 120 },
  { item: "Pizza", price: 350 },
  { item: "Fries", price: 90 },
  { item: "Coke", price: 60 },
  { item: "Pasta", price: 220 }
];

function calculateBill(orderItems) {
  const prices = orderItems.map(orderedItem => {
    const menuItem = menu.find(entry => entry.item.toLowerCase() === orderedItem.toLowerCase());
    if (!menuItem) {
      throw new Error(`"${orderedItem}" is not available on the menu`);
    }
    return menuItem.price;
  });

  return prices.reduce((total, price) => total + price, 0);
}

const orders = [
  ["Burger", "Fries", "Coke"],
  ["Pizza", "Pasta"],
  ["Burger", "Sushi", "Coke"]
];

orders.forEach((order, index) => {
  try {
    const bill = calculateBill(order);
    console.log(`Order ${index + 1} [${order.join(", ")}] -> Total bill: ₹${bill}`);
  } catch (error) {
    console.log(`Order ${index + 1} [${order.join(", ")}] -> Error: ${error.message}`);
  }
});
