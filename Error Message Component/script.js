"use strict";

const container = document.querySelector(".error-container");
const closeButton = document.querySelector(".error-close-button");

const hideError = () => {
    if (container.classList.contains("fade")) return;
    container.classList.add("fade");
    setTimeout(() => {
        container.classList.add("hide");
    }, 500);
}
closeButton.addEventListener("click", hideError);
setTimeout(hideError, 2 * 1000);