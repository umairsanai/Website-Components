"use strict";

/*
    Optional chaining is a technique in which we 
    don't have to check if a property is undefined/null
    to access it's properties. this technique
    just returns early if further nested properties can't
    be accessed as the current object is "undefined/null".

    e.g.

    a.b.c.d.e willl give error, if b is undefined / null or c is undefined / null
    or even d is undefined / null.

    so insted, we will write it like this:

    a?.b?.c?.d?.e

    if b will be undefined/null, it'll never check "c" and so on.

    with brackets, we use:

    a?.[b]?.[c] and so on.

*/

let me = {
    name: "Umair",
    contact: {
        email: "anwarumair801@gmail.com",
        phone: "11122223333"
    },
    say() {
        console.log(`My name is ${this.name}`);
    }
};

console.log(me.phone?.["number"]);
// Alternative
console.log(me?.["phone"]?.["number"]);

// for methods:

me?.say?.();

// on arrays:

let arr = [{name: "umair"}];

console.log(arr[0]?.name, arr[1]?.name);

