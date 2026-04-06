"use strict";

const MAX = 100;
let output, player, gameOver, curr = [], total = [];
const players = [select("player-1"), select("player-2")];
const totalElement = [select("player1-total-score"), select("player2-total-score")];
const currScoreElement = [select("player1-current-score"), select("player2-current-score")];
const roll_button = select("roll-btn");
const hold_button = select("hold-btn");
const new_game_button = select("new-game-btn");
const dice = select("dice");

function select(selector) {
    return document.querySelector("." + selector);
}
const rollDice = () => {

    if (gameOver)   
        return;

    output = Math.ceil(Math.random()*6);
    dice.textContent = output;
    
    if (output === 1) {
        curr[player] = 0;
        hold();
    }
    else {
        curr[player] += output;
        currScoreElement[player].textContent = curr[player];
    }
}

const hold = () => {

    if (gameOver)
        return;

    total[player] += curr[player];
    curr[player] = 0;

    totalElement[player].textContent = total[player];
    currScoreElement[player].textContent = curr[player];

    if (total[player] >= MAX) {
        players[player].classList.add("winner");
        dice.classList.add("hide");
        gameOver = true;
        return;
    }

    players[player].classList.remove("turn");
    player = (player+1)%2;
    players[player].classList.add("turn");
}

const restartGame = () => {
    gameOver = false;
    player = curr[0] = total[0] = curr[1] = total[1] =
    totalElement[0].textContent = totalElement[1].textContent = 
    currScoreElement[0].textContent = currScoreElement[1].textContent = 0;

    players[0].classList.add("turn");
    players[1].classList.remove("turn");
    dice.classList.remove("hide");
    players[0].classList.remove("winner");
    players[1].classList.remove("winner");

    dice.textContent = "?"
}

restartGame();
new_game_button.addEventListener("click", restartGame);
roll_button.addEventListener("click", rollDice);
hold_button.addEventListener("click", hold);