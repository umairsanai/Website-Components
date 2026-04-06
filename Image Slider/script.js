let currImage = 0;
const images = document.querySelectorAll(".slide");
const radioContainer = document.querySelector(".radio-container");

const createDots = () => {
    for (let i = 0; i < images.length; i++) {
        radioContainer.insertAdjacentHTML("beforeend", `<div id="radio-${i+1}" class="radio"></div>`);
    }
    document.querySelector(`#radio-1`).classList.add("select-radio");
}
const removeRadios = () => {
    const radios = document.querySelectorAll(".radio");
    radios.forEach((r) => {
        r.classList.remove("select-radio");
    });
}

const goToSlide = (s) => {
    images.forEach((image, i) => {
        image.style.transform = `translateX(${(i-s)*100}%)`;
    });
    removeRadios();
    document.querySelector(`#radio-${s+1}`)?.classList.add("select-radio");
}
const nextSlide = () => {
    currImage = currImage == images.length-1 ? 0 : currImage + 1;
    goToSlide(currImage);
}
const prevSlide = () => {
    currImage = currImage == 0 ? images.length-1 : currImage - 1;
    goToSlide(currImage);
}
document.querySelector(".left").addEventListener("click", prevSlide);
document.querySelector(".right").addEventListener("click", nextSlide);

goToSlide(0);
createDots();

document.querySelectorAll(".radio").forEach((radio, i) => {
    radio.addEventListener("click", () => {
        removeRadios();
        currImage = i;
        goToSlide(currImage);
        radio.classList.add("select-radio");
    });
});