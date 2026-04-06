"use strict";


/*
    Other methods:
    .startsWith()
    .endsWith()
*/


// padStart(
//          final length we want to get, 
//          str we want to pad with
// )

// single space :-> 6-5 = 1
console.log("Umair".padStart(6, " "));

function maskCredictCard(number) {
    return String(number).slice(-4).padStart(String(number).length, "*");
}

console.log(maskCredictCard(74747727));

// in .slice(start, end) same as substr() in C++
// in .slice() we can use negative indices, which will start
// from the end e.g. -1 will represent last index,
// -2: second last, and so on. 

// There is also a method split:

console.log("Splitted: ", "Umair Anwar Sanai".split(" "));

// .join()

// converts array elements in a string and joins 
// them with the string argument in join method between 
// them. Default is ","

console.log(["Umair", "Anwar"].join(" + "));