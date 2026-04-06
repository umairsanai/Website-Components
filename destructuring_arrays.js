"use strict";

const arr = [1,2,3,4,5];

// no problem if we have less variables than arr.length
// because, only the first ones will be copied and rest will not.

let [x,y,z] = arr; // 1 2 3

let [a,b,c,d,e] = arr; // 1 2 3 4 5

// to miss some nums in the middle
let [i, ,j] = arr; // 1 3

// if we want first 3 in i and 1 in j, we can just simply 
// do this after line 6.
// Swap:
[i, j] = [j, i];


// if we have less values in the array:
const names = ["Umair", "Anwar"];
let [first, second, rollNo] = names;

// rollNo = undefined;

// to avoid this, we can set default values:
// let [first = "", second = "", rollNo = 0] = names;


let p = 10, q = 20;

// reusing existing variables;
[p, q] = arr;

console.log(p, q);
