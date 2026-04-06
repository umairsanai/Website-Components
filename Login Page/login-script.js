"use strict";

let accounts = [
    {name: "Umair", password: "umair@giki"},
    {name: "Huzaifa", password: "huzaifa@giki"},
]

const usernameInput = document.querySelector(".username-input");
const passwordInput = document.querySelector(".password-input");
const submitButton = document.querySelector(".submit");
const allInputs = document.querySelectorAll("input");
const messageBox = document.querySelector(".message");
const focusClass = "focus";

const authenticate = () => {
    const username = usernameInput.value;
    const pass = passwordInput.value;
    const loggedInUser = accounts.find((acc) => {return acc.name === username && acc.password === pass});
    messageBox.classList.add("hide");
    setTimeout(() => {
        messageBox.textContent = loggedInUser ? `Welcome back!` : `User not found!`;
        messageBox.classList.remove("hide");
    }, 300);
    return loggedInUser ? true : false;
}

allInputs.forEach((inp) => {
    inp.addEventListener("focus", () => {
        inp.classList.add("focus");        
    });
    inp.addEventListener("blur", () => {
        inp.classList.remove("focus");        
    });
});


submitButton.addEventListener("click", authenticate);
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        if (usernameInput.classList.contains("focus")) {
            passwordInput.focus();
        } else {
            const loggedIn = authenticate();
            if (loggedIn) {
                usernameInput.value = passwordInput.value = "";
                passwordInput.blur();
            }
        }
    }
    if (e.key === "Backspace") {
        if (passwordInput.classList.contains("focus") && passwordInput.value === "") {
            const previousValue = usernameInput.value;
            usernameInput.focus();
            setTimeout(() => {
                usernameInput.value = previousValue;
            }, 0.0001);
        }
    }
});