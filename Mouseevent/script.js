"use strict";

document.querySelectorAll(".link").forEach((link) => {
    link.addEventListener("mouseover", () => {
        document.querySelectorAll(".link").forEach((other_link) => {
            other_link.classList.add("gray-out");
        });
        link.classList.remove("gray-out");
        link.classList.add("focus-link");
    });
});
document.querySelectorAll(".link").forEach((link) => {
    link.addEventListener("mouseout", () => {
        document.querySelectorAll(".link").forEach((other_link) => {
            other_link.classList.remove("gray-out");
        });
        link.classList.remove("focus-link");
    });
});

