"use strict";

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicle) {
    super(name, rating);
    this.vehicle = vehicle;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance, driver) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
    this.driver = driver;
  }

  calculateFare() {
    if (this.distance === undefined || this.distance === null || typeof this.distance !== "number" || Number.isNaN(this.distance)) {
      throw new Error("Distance is required and must be a number");
    }
    if (this.distance < 0) {
      throw new Error("Distance cannot be negative");
    }
    const baseFare = 50;
    const ratePerKm = 12;
    return baseFare + this.distance * ratePerKm;
  }
}

const driver = new Driver("Raj", 4.8, { model: "Swift Dzire", number: "UP85 AB 1234" });
const rider = new User("Sumit", 4.6);

console.log(`Rider: ${rider.name} (${rider.rating}) | Driver: ${driver.name} (${driver.rating}) | Vehicle: ${driver.vehicle.model} ${driver.vehicle.number}`);

const trips = [
  new Trip("Mathura", "Agra", 55, driver),
  new Trip("Mathura", "Vrindavan", -10, driver),
  new Trip("Mathura", "Delhi", undefined, driver)
];

trips.forEach(trip => {
  try {
    console.log(`${trip.fromLocation} -> ${trip.toLocation}: Fare = ₹${trip.calculateFare()}`);
  } catch (error) {
    console.log(`${trip.fromLocation} -> ${trip.toLocation}: Error - ${error.message}`);
  }
});
