"use strict";

let obj = {
    name: "Umair",
    fatherName: "Anwar",
    faculty: "FCSE",
}

// Directly accessing: Error

// for (const [key, val] of obj) {
//     console.log(`${key} -> ${val}`);
// }

// Correct way of looping objects:

// If we want to loop only:

// 1. Keys:

console.log("\n\n" + "Keys:");

for (const key of Object.keys(obj)) {
    console.log(`${key}`);
}


// 2. Values:

console.log("\n\n" + "Values: ");

for (const val of Object.values(obj)) {
    console.log(`${val}`);
}


// 3. Both Keys and Values:

console.log("\n\n" + "Both Keys and Values: ");

for (const [key, val] of Object.entries(obj)) {
    console.log(`${key} -> ${val}`);
}

// OR

// for (const entry of Object.entries(obj)) {
//     console.log(`${entry[0]} -> ${entry[1]}`);
// }