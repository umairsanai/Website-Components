"use strict";


const startButton = document.querySelector(".start");
const stopButton = document.querySelector(".stop");
const resetButton = document.querySelector(".reset");
const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");
const milliseconds = document.querySelector(".milliseconds");
let x = 0, timer = -1;


const updateTime = () => {
        hours.textContent = String(Math.floor(x / (60*60*100)) % 24).padStart(2,0);
        minutes.textContent = String(Math.floor(x / (60*100)) % 60).padStart(2,0);
        seconds.textContent = String(Math.floor(x / 100) % 60).padStart(2,0);
        milliseconds.textContent = String(x % 100).padStart(2,0);
};
const stopTimer = () => {
    clearInterval(timer);
    timer = -1;
}
const startTimer = () => {
    if (timer === -1) {
        timer = setInterval(() => {
            x++;
            updateTime();
        }, 10);
    }
}
stopButton.addEventListener("click", () => {
    stopTimer();
});

startButton.addEventListener("click", () => {
    startTimer();
});
resetButton.addEventListener("click", () => {
    x = 0;
    stopTimer();
    updateTime();
});
