"use strict";

let count = 0, componentsAdded = 0;
const componentsToAdd = 5;
const countELement = document.querySelector(".count");
const arrowUpButton = document.querySelector(".arrow-up-container");
const firstComponent = document.querySelector("#component-0"); 

const addComponents = () => {
    // Add 5 components
    for (let i = 0; i < componentsToAdd; i++) {
        document.body.insertAdjacentHTML("beforeend", `
            <div id="component-${++componentsAdded}" class="grand-parent">
                <div class="parent">
                    <div class="child"></div>
                </div>
            </div>
        `);
    }
}


// new IntersectionObserver(callbackFunction, optionsObject)

/*
    Efficient because it only fires event when the element
    being observed passed any one threshold.

    Maximum 5-6 values in practical senarios.

    A lot efficient that scroll event listener.
    
*/

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.95) {

            addComponents();

            // Remove previous last observer and set current last box to observe.
            observer.unobserve(document.querySelector(`#component-${componentsAdded-componentsToAdd}`));
            observer.observe(document.querySelector(`#component-${componentsAdded}`));
        }
    });
}, {
    root: null, // => observes position w.r.t viewport
    threshold: 0.95, // => fires event when intersectionRatio changes and crosses 95% e.g. (from 97 to 93 or 93 to 97)
});

let firstRun = true;
const firstComponentObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (firstRun) {
            firstRun = false;
            return;
        }
        if (entry.intersectionRatio >= 0.95) {
            countELement.textContent = `Count: ${++count}`;
            arrowUpButton.classList.add("hide-arrow");
            setTimeout(() => arrowUpButton.style.display = "none", 300);
        }
        if (entry.intersectionRatio <= 0.5) {
            arrowUpButton.style.display = "flex";
            setTimeout(() => arrowUpButton.classList.remove("hide-arrow"), 200);
        }
    });
}, {
    root: null,
    threshold: [0.5, 0.95],
});

observer.observe(firstComponent);
firstComponentObserver.observe(firstComponent);

arrowUpButton.addEventListener("click", () => {
    firstComponent.scrollIntoView({behavior:"smooth"});
});