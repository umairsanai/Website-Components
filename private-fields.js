"use strict";

class Person {

    // Private property:
    #password;

    constructor(name, age, password) {
        this.name = name;
        this.age = age;
        this.#password = password;
    }
    
    // Getter for private property
    get password() {
        return this.#password;
    }

    #resign() {
        console.log(`${this.name} is resigning!`);
    }

    introduce() {
        console.log(`Hello, I'm ${this.name}. I'm ${this.age} years old!`);
        this.#resign();
    }

};