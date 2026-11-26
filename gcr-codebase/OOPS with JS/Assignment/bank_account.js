"use strict";

class BankAccount {
  #balance;

  constructor(initialBalance = 0) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Deposit amount must be a positive number");
    }
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Withdrawal amount must be a positive number");
    }
    if (amount > this.#balance) {
      throw new Error(`Insufficient balance. Available: ₹${this.#balance}, requested: ₹${amount}`);
    }
    this.#balance -= amount;
    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);
console.log("Opening balance:", account.getBalance());

console.log("Deposit 500 -> balance:", account.deposit(500));
console.log("Deposit 250 -> balance:", account.deposit(250));
console.log("Withdraw 300 -> balance:", account.withdraw(300));

const attempts = [
  () => account.withdraw(5000),
  () => account.withdraw(-50),
  () => account.deposit(0)
];

attempts.forEach(attempt => {
  try {
    attempt();
  } catch (error) {
    console.log("Error:", error.message);
  }
});

console.log("Direct access to balance:", account.balance);
console.log("Final balance:", account.getBalance());
