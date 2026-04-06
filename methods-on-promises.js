"use strict"

// Promise.all()
// Promise.any()
// Promise.race()
// Promise.allSettled()

// Just search about all functions on gemini/gpt

// All run concurrently!


// Will return the first fulfilled promise

Promise.any([
    Promise.reject("1. Failure"),
    Promise.reject("2. Failure"),
    Promise.resolve("3. Success"),
])
.then(res => console.log(res))
.catch(err => console.error(err));



/*
    PRACTICAL APPLICATION of Promise.race():

    we can use timeout function which will return rejected
    promise after a certain timeout threshold, to avoid
    unexpected delays in fetching something / any asynchronus
    code.
*/


// function getResolved(inp = "resolved!", delay = 0.1) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(inp);
//         }, delay * 1000);
//     });
// }


// function timeout() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             reject(new Error("Request took too long!"));
//         }, 0.5 * 1000);
//     });
// }


// (async () => {
//     try {
//         const res = await Promise.race([
//             getResolved(1, 3),
//             getResolved(2, 2),
//             getResolved(3, 3),
//             timeout()
//         ]);
//         console.log(res);
//     } catch(err) {
//         console.error(err);
//     }
// })();