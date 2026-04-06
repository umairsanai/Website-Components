const countELement = document.querySelector(".count");
const arrowUpButton = document.querySelector(".arrow-up-container");
const firstComponent = document.querySelector("#component-0"); 
const secondComponent = document.querySelector("#component-1"); 

const secondComponentObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.9) {
            entry.target.querySelector(".parent").classList.remove("blur");
        } 
        if (entry.isIntersecting) {
            entry.target.classList.remove("shift");
            // secondComponentObserver.unobserve(document.querySelector("#component-1"));
        } else {
            entry.target.classList.add("shift");            
            entry.target.querySelector(".parent").classList.add("blur");
        }
    });
}, {
    root: null,
    threshold: [0.3, 0.9],
});

secondComponentObserver.observe(secondComponent);

arrowUpButton.addEventListener("click", () => {
    firstComponent.scrollIntoView({behavior:"smooth"});
});
