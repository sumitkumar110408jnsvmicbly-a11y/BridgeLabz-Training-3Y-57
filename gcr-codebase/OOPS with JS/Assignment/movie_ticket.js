"use strict";

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

MovieTicket.prototype.printTicket = function () {
  console.log(`Movie: ${this.movieName} | Seat: ${this.seatNo} | Price: ₹${this.price}`);
};

const ticket1 = new OnlineTicket("Inception", "A12", 250, 30);
const ticket2 = new OnlineTicket("Interstellar", "B07", 300, 40);

ticket1.printTicket();
console.log(`Total amount (with fee): ₹${ticket1.getTotalAmount()}`);

ticket2.printTicket();
console.log(`Total amount (with fee): ₹${ticket2.getTotalAmount()}`);

console.log("printTicket is an own property of ticket1:", ticket1.hasOwnProperty("printTicket"));
console.log("printTicket found on MovieTicket.prototype:", MovieTicket.prototype.hasOwnProperty("printTicket"));
console.log("Chain: ticket1 -> OnlineTicket.prototype -> MovieTicket.prototype -> Object.prototype");
console.log("Shared method:", ticket1.printTicket === ticket2.printTicket);
