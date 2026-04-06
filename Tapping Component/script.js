"use strict";

let lastClicked = null;
let content = ["Sent Successfully!", "Received Successfully!", "Shared with Umair!"];
const contentContainer = document.querySelector(".content-container");
const buttons = document.querySelectorAll(".buttons");

document.body.addEventListener("click", (e) => {
    if (lastClicked) {
        lastClicked.classList.remove("shift");
    }
    if (e.target.classList.contains("btn")) {
        lastClicked = e.target;
        e.target.classList.add("shift");
        contentContainer.textContent = content[e.target.dataset.id-1];
    } else {
        lastClicked = null;
        contentContainer.textContent = "Hello, Umair!";
    }
});