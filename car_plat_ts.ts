
class Car {
    constructor(public name: string, public price: number) {}
}

class Customer {
    constructor(public name: string, public license: string) {}
}

class Rental {
    constructor(public car: Car, public customer: Customer,
                public days: number) {}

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
