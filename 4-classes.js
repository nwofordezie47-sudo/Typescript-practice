"use strict";
class Car {
    make;
    model;
    mileage;
    constructor(make, model, initialMileage) {
        this.make = make;
        this.model = model;
        this.mileage = initialMileage;
    }
    drive(distance) {
        if (distance > 0) {
            this.mileage += distance;
            console.log(`Drove ${distance} miles.`);
        }
    }
    getMileage() {
        return this.mileage;
    }
}
const myCar = new Car("Toyota", "Corolla", 0);
myCar.drive(150);
console.log(`Current mileage: ${myCar.getMileage()}`);
