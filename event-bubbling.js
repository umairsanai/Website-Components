"use strict";

/*
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style></style>
        <title>Practice</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
          }

          body {
            display: flex;
            flex-direction: column;
            align-items: center;
            overflow-x: hidden;
            background-color: rgb(238, 236, 236);
            height: 100vh;
            width: 100vw;
          }
          .grand-parent, .parent, .child {
            display: flex;
            justify-content: center;
            align-items: center;
          }
          .grand-parent {
            width: 100vw;
            height: 100vh;
            background-color: rgb(3, 50, 73);
          }
          .parent {
            width: 50vw;
            height: 50vh;
            background-color: rgb(234, 14, 73);
            border-radius: 5px;
          }
          .child {
            width: 25vw;
            height: 25vh;
            background-color: rgb(230, 255, 4);
            border-radius: 5px;
          }
          .count {
            position: absolute;
            top: 12%;
            font-size: 30px;
            color: white;
            font-weight: bold;
          }

        </style>
    </head>
    <body>
      <div class="grand-parent">
        <div class="parent">
            <div class="child"></div>
        </div>
    </div>
    <div class="count">Count: 0</div>
      <script src="practice.js"></script>
    </body>
</html>

*/

let count = 0;
const randomInt = () => Math.round(Math.random()*255);
const randomColour = () => `rgb(${randomInt()},${randomInt()},${randomInt()})`;
const countELement = document.querySelector(".count");

document.querySelector(".child").addEventListener("click", (e) => {
    e.currentTarget.style.backgroundColor = randomColour();
    console.log("Child clicked!");
});
document.querySelector(".parent").addEventListener("click", (e) => {
    e.currentTarget.style.backgroundColor = randomColour();
    console.log("Parent clicked!");
});
document.querySelector(".grand-parent").addEventListener("click", (e) => {
    e.currentTarget.style.backgroundColor = randomColour();
    countELement.textContent = `Count: ${++count}`;
    console.log("Grand Parent clicked!");
});