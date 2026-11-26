"use strict";

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    return `${this.name} from ${this.department} is doing assigned tasks.`;
  }
}

class Manager extends Employee {
  work() {
    return `${this.name} from ${this.department} is managing the team and planning projects.`;
  }
}

const people = [
  new Employee("Amit", "Tech"),
  new Manager("Sara", "Tech"),
  new Employee("Ravi", "HR"),
  new Manager("Neha", "HR")
];

people.forEach(person => {
  console.log(`[${person.constructor.name}] ${person.work()}`);
});

console.log("Polymorphism: the same call person.work() runs a different version depending on the object's actual class at runtime.");
