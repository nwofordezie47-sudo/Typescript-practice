class Car {
    public make: string;
    public model: string;
    private mileage: number;

    constructor(make: string, model: string, initialMileage: number) {
        this.make = make;
        this.model = model;
        this.mileage = initialMileage;
    }

    public drive(distance: number): void {
        if (distance > 0) {
            this.mileage += distance;
            console.log(`Drove ${distance} miles.`);
        }
    }

    public getMileage(): number {
        return this.mileage;
    }
}

const myCar = new Car("Toyota", "Corolla", 0);
myCar.drive(150);
console.log(`Current mileage: ${myCar.getMileage()}`);

export {}
