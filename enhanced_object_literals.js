"use strict";


/*
    we can use ?? operator in place of ||, but the difference
    is that the ?? operator is a nullish operator and treates
    only "null" and "undefined" as falsy values and
    "0" and "" (empty string) as truthy values as they're
    not nullish.
    
*/


/*
    Enhanced Object Literal Functions introduced in ES6
*/

// if we want to copy an object from outside into another object:

let contact = {
    phone: "0308-6530829"
};

let a = {
    name: "Umair",
    age: 18,

    // 1.
    //  if names are different:
    // newprop: old_obj
    
    // if names are same:
    contact,


    // 2.  we can write methods like this:
    sayName() {
        console.log(this.name);
    }
};

console.log(a.contact.phone);
a.sayName();

// we can calculate property names:

let properties = ["place", "city"];

let newObj = {
    // we just have to wrap property names as strings 
    // in the square brackets
    [properties[0]]: "Hala",
    [`name_${1+2}`]: "Umair",
};

console.log(newObj);


