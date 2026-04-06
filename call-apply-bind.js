"use strict";


// Function returning Function

const greet = (greeting) => {
    return (name) => {
        console.log(`${greeting}, ${name}`);
    }
}

greet("Hello")("Umair");


/*
    fn.call(thisArf, parameter_1, parameter_2);

    .call() is a method on any function and it calls
    the funciton immediately after getting "this"
    as a parameter and other paramters too.

    on the other hand, if we don't want to call yet,
    we can use .bind() method

    const bindedFunction = fn.bind(thisArg, para_1, para_2);

    .bind() returns a new funciton in which the "this"
    of that function is set to thisArg always.

*/
