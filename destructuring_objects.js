"use strict";

// Section 9, Lecture 4 - JavaScript Udemy - Jonas Schmedtmann

let me = {
    firstName: "Umair",
    secondName: "Anwar",
    age: 19,
    birthDate: {
        day: "Sunday",
        date: 4,
        month: 6,
        year: 2006 
    },
    education: {
        semester: 3,
        program: "Computer Science",
        faculty: "FCSE",
        university: "GIKI"
    },
    address: {
        landmark: "Bhai Muhammad Kabab House",
        colony: "Balouch Colony",
        block: "Block-4",
        society: "KAECHS",
        city: "Karachi"
    }
}

/*
    syntax: {propertyName: nameYouWant, ........} = obj;
*/
const {firstName: person_name, secondName: father_name} = me;

console.log(person_name, father_name);

/*
    if we don't explicitly want different names than the property names, 
    we can just simply write:
*/

const {firstName, secondName} = me;
console.log(firstName, secondName);

/*
    we can have defualt values also, similar to destructuring arrays:    
*/

// combining specific names with default values and nested objects.
const {school = "", college = "", university: uni = ""} = me.education;

console.log(school, college, uni);

/*
    if we have exisiting variables, we will have to wrap the expression
    in parenthesis, otherwise JS engine will throw an error as it 
    will consider it as a code block.
*/

let birthDay;
({birthDate: birthDay} = me);

console.log("Birthday: " + birthDay.date + "-" + birthDay.month + "-" + birthDay.year);

/*
    If we have a same variable name as the property:      
*/

let age;
({age} = me);

// this will access age property and name it age with just single word: age; 
// as in Line 70.

console.log("Age: " + age);

/*
    we can also pass an object as a single parameter to a funciton and
    then destructure it in the function right away to make it easy when we 
    have lots of parameters.
*/

