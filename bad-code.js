"use strict"

let budget = [
  { value: 250, description: 'Sold old TV 📺', user: 'jonas' },
  { value: -45, description: 'Groceries 🛒', user: 'jonas' },
  { value: 3500, description: 'Monthly salary 💰', user: 'jonas' },
  { value: 300, description: 'Freelancing 🧑‍💻', user: 'jonas' },
  { value: -1100, description: 'New iPhone 📱', user: 'jonas' },
  { value: -20, description: 'Candy 🍭', user: 'matilda' },
  { value: -125, description: 'Toys 🧸', user: 'matilda' },
  { value: -1800, description: 'New Laptop 💻', user: 'jonas' },
];

const spendingLimits = Object.freeze({
  jonas: 1500,
  matilda: 100,
});

/*
    Error! because the object is freezed (made purely constant). 
    we can't add new properties to it.
    
        spendingLimits["umair"] = 1000;
    
*/

function addExpense(value, description, user = "jonas") {

    user = user.toLowerCase();

    const lim = spendingLimits[user] ? spendingLimits[user] : 0;
    
    if (value <= lim) {
        budget.push({ value: -value, description, user});
    }
};

addExpense(10, 'Pizza 🍕'); 
addExpense(100, 'Going to movies 🍿', 'Matilda'); 
addExpense(200, 'Stuff', 'Jay');

function checkSpendingLimit() {    
    budget.forEach( el => {
        const lim = spendingLimits[el.user] ? spendingLimits[el.user] : 0;

        if (el.value < -lim)
            el.limitExceeded = true;
    });
};

checkSpendingLimit();
console.log(budget);

function itemsExpensiveThan(limit) {
  return budget.reduce((acc, entry) => {
        return acc += entry.value <= -limit ? `${entry.description.slice(-2)} / ` : "";
  }, "").slice(0, -2);
};

console.log(itemsExpensiveThan(1000));
