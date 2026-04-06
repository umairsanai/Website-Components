"use strict";

const download_button = document.querySelector(".download-button");
const close_button = document.querySelector(".close-button");
const background_blur = document.querySelector(".blur");
const pop_up = document.querySelector(".pop-up");

const showPopup = () => {
    background_blur.classList.remove("hide");
    pop_up.classList.remove("hide");
}
const closePopUp = () => {
    background_blur.classList.add("hide");
    pop_up.classList.add("hide");
}

download_button.addEventListener("click", showPopup);
background_blur.addEventListener("click", closePopUp);
close_button.addEventListener("click", closePopUp);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape")
        closePopUp();
})