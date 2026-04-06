"use strict";

console.log("");
console.log("Inheritance by Constructor Functions:");
console.log("");

/*
    INHERITANCE BY CONSTRUCTOR FUNCTIONS
*/

const Person = function(firstName, lastName, phone) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.phone = phone;
};
Person.prototype.describe = function() {
    console.log(`I'm ${this.firstName} ${this.lastName}. My phone number is: ${this.phone}`);
};

const Student = function(firstName, lastName, phone, studentID) {
    // Instead of initilaizing first three arguments again, we'll reuse Person function

    // This is method for inheriting same properties as parent: 

    Person.call(this, firstName, lastName, phone);
    this.studentID = studentID;
};

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.getRegNumber = function() {
    return this.studentID;
}

/*
    And to inherit methods, we'll use 
    
        Child.prototype = Object.create(Parent.prototype)

    which will create a new object who's prototype will be equal to
    Parent.prototype and we'll assign this to our child object's prototype.

    hence, 

Student:
    .__proto__ = Student.prototype
                    .__proto__ = Parent.prototype
                                    .__proto__ = Object.prototype
                                                    .__proto__ = null


    We first link the prototype, and then define additional
    methods on the child object's prototype such that they
    don't get overwritten by the new object made by Object.create().
    first we create a new object, link it's prototype to parent's
    prototype, assign it to child's prototype and then define
    methods on child's prototype object which we just made.                                            
    
*/


const me = new Student("Umair", "Anwar", "0308-6530829", 2024641);


me.describe();
console.log(`Reg No: ${me.getRegNumber()}`);

/*

    This is essential to write inorder to reset the constructor's value.
    It's changed because we change Student.prototype's value and assigned a
    completely new object to it. 
    Initially, the Student.prototype object's .constructor was set to Student function.
    but when we assigned a completely new object to it, we lost that object.
    now, the new object being returned has no constructor property but, that
    new object's .__proto__ is set to Person.prototype which has constructor
    property set to "Person". this is how we get "Student.prototype.constructor" equals to "Person".

    therefore, we've to set it as:
    Student.prototype.constructor = Student

    always.....

*/

console.log("");
console.log("Inheritance by Object.create():");
console.log("");


/*
    INHERITANCE BY OBJECT.CREATE()
*/


const CarProto = {    
    accelerate() {
        this.speed += 20;
        this.showSpeed();
    },
    brake() {
        this.speed -= 10;
        this.speed = Math.max(this.speed, 0);
        CarProto.showSpeed.call(this);
        // this.showSpeed();
    },
    showSpeed() {
        console.log(`${this.make} is going at ${this.speed} km/h`);
    },
    init(make, speed) {
        this.make = make;
        this.speed = speed;
    }
};

// Linking child prototype with parent prototype
const EvProto = Object.create(CarProto);

// Overwriting methods:
EvProto.init = function(make, speed, charge) {
    this.charge = charge;
    CarProto.init.call(this, make, speed);
}
EvProto.showSpeed = function() {
    console.log(`${this.make} is going at ${this.speed} km/h with a charge of ${this.charge}%`);
};
EvProto.accelerate = function() {
    this.charge -= 1;
    CarProto.accelerate.call(this);
};
// Making a new method
EvProto.chargeBattery = function(chargeTo) {
    this.charge = Math.min(100, chargeTo);
    console.log(`Charged till ${this.charge}%`);
};

/*
    After defining methods on child prototype and linking
    it with parent's prototype, we'll simply make a new
    object by Object.create() and provide it Child prototype

    Simply:
        Connect Prototypes
        Redefine some functions / new methods if you want
        Create child object.

    Simple as that.
     
*/

const tesla = Object.create(EvProto);
tesla.init("Tesla", 120, 50);
tesla.accelerate();
tesla.brake();
tesla.chargeBattery(99);
tesla.accelerate();
tesla.accelerate();



/*
    To make properties and methods protected, we will use _ before their name. e.g.
    class A {
        constructor() {
            this._protected_property = "something!";
        }
    }

    we will still be able to access it from outside, but it just
    indicates that this shouldn't be touched outside of the class.
*/


/*
    POINTS ABOUT INHERITANCE IN ES6 CLASSES:

    
    => while doing inheritance in ES6 Classes, we need to call super() function in child class's constructor
    before using "this" in child's constructor.

    => Also, if we don't want to add any extra property in the constructor
    we can just ignore the whole constructor method from start.
*/


/*
    INHERITANCE BY ES6 CLASSES:
*/

/*

    class Car {
        constructor(make, speed) {
            this.make = make;
            this.speed = speed;
        }
        accelerate() {
            this.speed += 20;
            this.showSpeed();
        }
        brake() {
            this.speed -= 10;
            this.speed = Math.max(this.speed, 0);
            this.showSpeed();
        }
        showSpeed() {
            console.log(`${this.make} is going at ${this.speed} km/h`);
        }
    }

    class EV extends Car {
        // Private property:

        // we have to create it outside the constructor
        // and later assign it in the constructor if required.

        #charge;

        constructor(make, speed, charge) {
            super(make, speed);
            this.#charge = charge;
        }
        accelerate() {
            this.#charge -= 1;
            super.accelerate.call(this);
            return this;
        }
        showSpeed() {
            console.log(`${this.make} is going at ${this.speed} km/h with a charge of ${this.#charge}%`);
        }
        chargeBattery(chargeTo) {
            this.#charge = Math.min(100, chargeTo);
            return this;
        }
        get charge() {
            return this.#charge;
        }
        static describe() {
            console.log("This is an EV Car!");
        }
    }

        
    const tesla = new EV("Tesla", 120, 50);
    tesla.accelerate();
    tesla.brake();
    tesla.chargeBattery(99);
    tesla.accelerate();
    tesla.chargeBattery(100).accelerate().accelerate().chargeBattery(100).brake();
        
*/