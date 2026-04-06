"use strict";

const jokeElement = document.querySelector(".joke");

function wait(time) {
    return new Promise(resolve => setTimeout(resolve, time * 1000));
}

const getJoke = async function () {
    const jokeJSON = await fetch(`https://official-joke-api.appspot.com/random_joke`);
    const jokeObj = await jokeJSON.json();
    console.log(jokeObj);
    jokeElement.innerHTML = `${jokeObj.setup}`;

    await wait(5);
    jokeElement.classList.add("hide");
    await wait(1);

    jokeElement.innerHTML = `${jokeObj.punchline}`;
    jokeElement.classList.remove("hide");
};

getJoke();
