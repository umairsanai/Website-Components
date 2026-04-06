const delay = 10;
const alphabets = `abcdefghijklmnopqrstuvwzyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789*&^%$#@!~\`/\\'";:+=.,`;
const passElem = document.querySelector(".password");
let pass = "yvbRkAQErfOlWbST".split("");
let time = 0;

pass.forEach((letter, i) => {
    passElem.insertAdjacentHTML("afterbegin", `<div class="letter pass-${i+1}">${letter}</div>`);
});

const timer = setInterval(() => {
    if (time > pass.length*delay) {
        clearInterval(timer);
        return;
    }
    for (let i = time/10; i < pass.length; i++) {
        pass[i] = alphabets[Math.round(Math.random()*(alphabets.length-1))];
    }
    time += 10;
    document.querySelectorAll(".letter").forEach((elem, i) => {
        elem.textContent = pass[i];
    })
}, 50);
