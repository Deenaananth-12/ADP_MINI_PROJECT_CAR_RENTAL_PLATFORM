"use strict";
class Car {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}
class Customer {
    name;
    license;
    constructor(name, license) {
        this.name = name;
        this.license = license;
    }
}
class Rental {
    car;
    customer;
    days;
    constructor(car, customer, days) {
        this.car = car;
        this.customer = customer;
        this.days = days;
    }
    display() {
        console.log("Customer:", this.customer.name);
        console.log("License:", this.customer.license);
        console.log("Car:", this.car.name);
        console.log("Rental Days:", this.days);
        console.log("Total Amount: ₹", this.days * this.car.price);
    }
}
// Objects
let c = new Car("High End", 2000);
let u = new Customer("DEENAA", "TN789456");
let r = new Rental(c, u, 13);
r.display();
