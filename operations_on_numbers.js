"use strict";

// as we use commas in english, we can use _ in js as number separator
console.log(3_000_000_000);

console.log("Parsing: ");
console.log(Number.parseInt("102032uavY"));
console.log(Number.parseFloat("1020.320001uavY"));
console.log(Number.parseFloat("2000IP500"));

console.log("isInteger: ");
console.log(Number.isInteger("20"));
console.log(Number.isInteger(+"20"));
console.log(Number.isInteger(20.1));

// this is a small trick to use isFinite to check
// if we have a valid number if we're dealing with floats.
// otherwise, isInteger is best for integers.

console.log("isFinite: ");
console.log(Number.isFinite(20.1));
//  +"20" converts string on right side to number.
// string should start with the number. it returns the number coming first in a mix of 
// alphabets and numbers string.

// To print fixed numbers after decimal point.
console.log((2034).toFixed(5));
console.log((2034.3454344).toFixed(2));

// To find locale of the user from the browser, we use:
// const locale = navigator.locale;


