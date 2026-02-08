function Vehicle(brand, year) {
    this.brand = brand;
    this.year = year;
};

Vehicle.prototype.start = function() {
    return `${this.brand} is.starting.`;
};

function Car(brand, year, doors) {
    Vehicle.call(this, brand, year);
    this.door = doors;
};

Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;

Car.prototype.honk = function() {
    return `${this.brand} goes.Beep.Beep.`;
};

let myCar = new Car("Honda", 2020, 4);
console.log(myCar.start());
console.log(myCar.honk());                                                       

