"use strict";

let highScore = 0, score, random, isGuessed;
const body = document.getElementById("body");
const verdict = document.querySelector(".verdict");
const input_field = document.querySelector(".user-input");
const score_count = document.querySelector(".score-count");
const again_button = document.querySelector(".again-button");
const check_button = document.querySelector(".check-button");
const question_mark = document.querySelector(".question-mark");
const highscore_count = document.querySelector(".highscore-count");
const verdicts = ["Start Guessing...", "📈 Too High!", "📉 Too Low!", "🎉 Correct Guess :)", "⛔ Invalid Input!", "🫢 You lost!"];
const grey = "rgb(42, 42, 42)", maroon = "rgb(136, 39, 39)";

const getInput = () => {
    const input = Number(input_field.value);
    input_field.value = "";

    if (isNaN(input) || input < 1 || input > 20) {
        return undefined;
    }    
    return input;
}

const restartGame = () => {
    score = 20;
    isGuessed = false;  
    input_field.value = "";
    score_count.textContent = score;
    question_mark.textContent = "?";
    verdict.textContent = verdicts[0];
    body.style.backgroundColor = grey;
    random = Math.ceil(Math.random()*20);
    console.log("Random: " + random);    
}

const compare = () => {
    let guess = getInput();  

    if (isGuessed) {
        return;
    }
    if (!guess) {
        verdict.textContent = verdicts[4];
        return;
    }
    
    if (score && random !== guess) {
        verdict.textContent = guess > random ? verdicts[1] : verdicts[2];
        score--;
    } else if (score && random === guess) { 
        isGuessed = true;
        body.style.backgroundColor = maroon;
        highScore = Math.max(score, highScore);
        verdict.textContent = verdicts[3];
        highscore_count.textContent = highScore;
        question_mark.textContent = random;
    }
    if (!score) {
        isGuessed = true;
        question_mark.textContent = random;
        verdict.textContent = verdicts[5];
    }
    score_count.textContent = score;
    return;
}

restartGame();
check_button.addEventListener("click", compare);
again_button.addEventListener("click", restartGame);
document.addEventListener("keypress", (event) => {
    if (event.key != "Enter")
        return;
    compare()
});