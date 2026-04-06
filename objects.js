"use strict";

// OOP with Constructor Function

    const Car = function(name, speed) {
        this.name = name;
        this.speed = speed;
        this.showSpeed();
    }
    Car.prototype.accelerate = function() {
        this.speed += 10;
        this.showSpeed();
    }
    Car.prototype.brake = function() {
        this.speed -= 5;
        this.showSpeed();
    }
    Car.prototype.showSpeed = function() {
        console.log(`${this.name} is going at ${this.speed} km/h`);
    }


    let bmw = new Car("BMW", 120);
    bmw.accelerate();
    bmw.brake();

    console.log("");

    let corolla = new Car("Corolla", 120);
    corolla.accelerate();
    corolla.brake();


    // Static Method:

    Car.tellName = function() {
        console.log(`Hey, this is a Car!`);
    }

    // corolla.tellName() -> Error!

    Car.tellName();

console.log("");
console.log("");

// OOP with ES6 Classes 


    class Vehicle {
        constructor(name, speed) {
            this.name = name;
            this.speed = speed;
            this.showSpeed();
        }
        accelerate() {
            this.speed += 10;
            this.showSpeed();
        }
        brake() {
            this.speed -= 5;
            this.showSpeed();
        }
        showSpeed() {
            console.log(`${this.name} is going at ${this.speed} km/h`);
        }

        // Static Method:

        static tellName() {
            console.log(`Hey, this is a Vehicle!`);
        }
    }

    console.log("");

    let audi = new Vehicle("Audi", 120);
    audi.accelerate();
    audi.brake();

    console.log("");

    let vitz = new Vehicle("Vitz", 120);
    vitz.accelerate();
    vitz.brake();

    // corolla.tellName() -> Error!

    Vehicle.tellName();


// In JS, static methods can't be called by objects (instances),
// they can only be called by class/constructor function.


