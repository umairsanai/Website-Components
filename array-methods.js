"use strict";


// For more detailed documents: MDN Mozilla 

/*
    METHODS:

    1. splice(start, deleteCount) -> to delete a subarray
    2. reverse() -> reverses the caller array
    3. join(seperator) -> return the array as string with 
                        "seperator" between elements.
    4. at() -> same as c++. it's useful when we try to 
             get back elements using negative indices
             as [] operator doesn't handle -ve indices.
    
    5. forEach() -> takes a callback function and passes 
                  atmost 3 arguments:
                 (currElement, index, array we are looping)

    arr.forEach(function(elem, i, arr) {

    });

    of course we can do:

    .forEach(function(elem) {
    })

    or

    .forEach(function(elem, i) {
    });

    depends on the situation, but the order of parameters
    stays the same i.e. element -> index -> array being looped.

    FOREACH for Sets and Maps:

    forEach(function(value, key, dataStructure) {

    }); ** Similar to arrays: (value, idx, array)

    The difference between the sets and the map is that:
    the map has key and values, but set doesn't have key-value
    pairs, so instead, the "key" has same value as "value" parameter.

*/

    // .map(callbackFun(elem, i, arr) {}) return a new array after calling function on each element and storing in new array

    const arr = [1,2,3];
    const doubles = arr.map((elem) => {return elem*2});
    console.log(doubles);


    // .filter(callbackFun(elem, i, arr) {return bool;}) returns a new array of ****ALL**** elements for which callbackFun
    // returns true (generally a condition);

    const odds = arr.filter((elem) => {return elem%2 !== 0});
    console.log(odds);

    // .reduce(callbackFun(accumulator, elem, i, arr) {return (...)}, initialAccumulator) 
    // returns a single value after looping array
    // Application: find sum of the array etc.

    const sum = arr.reduce((sum, elem) => {return sum+elem}, 0);
    console.log("Sum: " + sum);

    // .find((elem) => {return condition;})

    // returns only the ****FIRST ELEMENT**** in the array for which callBackFunction returns true;

    /*
        .some()
        .every()

        both take a callback function and return true if the callback function returns true for:
            some: atleast one element
            every: everty element.

        
    */

    /*
        .flat(n) *** n = 1 by default

            returns the flatted array (puts all the nested arrays inside into one single array.). goes n levels deep

        .flatMap()

            combination of map and flat. first runs map and takes a callback function as parameter, then returns the
            new array by map after flattening it.

            the limitation of flatMap is that the flat only works 1 level deep. if we want to go more deep,
            we have to use flat and them map or vice versa, according to the need.
    */

        let nested = [[1,2,[3,4,5,[6,7]], ["umair", ["anwar"]]], ["huzaifa", ["saleh", [19,2023]]]].flat(3);
        console.log(nested);

        // Make an array of 100 random numbers:
        console.log(Array.from({length: 100}, () => {return Math.ceil(Math.random()*100)}));    

const convertToTitle = (title = "") => {
    const exceptions = ["a", "an", "and", "the", "but", "or", "on", "in", "with"];
    const capitalize = str => str.replace(str[0], str[0].toUpperCase());
    return capitalize(title.toLowerCase().split(" ").map((word) => {
        return exceptions.includes(word) ? word : capitalize(word);
    }).join(" "));
}

// console.log(convertToTitle("and this IS a NICE tItLE"));





