/*

.links-container {
    width: 100vw;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 30px;
    height: 200px;
}
.link {
    text-decoration: none;
    color: black;
    font-size: 20px;
}
.section {
    height: 100vh;
    width: 96vw;
    border: 3px solid black;
    display: flex;
    font-size: 30px;
    border-radius: 10px;
    justify-content: center;
    align-items: center;
    margin: 0 0 10px 0;
}
    
*/

/*
<div class="links-container">
    <a class="link" id="link-1">Section 1</a>
    <a class="link" id="link-2">Section 2</a>
    <a class="link" id="link-3">Section 3</a>
</div>

<section class="section" id="section-1">Sec 1</section>
<section class="section" id="section-2">Sec 2</section>
<section class="section" id="section-3">Sec 3</section>
*/

document.querySelectorAll(".section").forEach((section, i) => {
    section.addEventListener("click", () => {
        window.scrollTo({
            left: document.querySelector(`#link-${i+1}`).parentElement.getBoundingClientRect().left,
            top: document.querySelector(`#link-${i+1}`).parentElement.getBoundingClientRect().top,
            behavior: "smooth",
        });
    });
});
document.querySelectorAll(".link").forEach((link, i) => {
    link.addEventListener("click", () => {
        const marginLeft = getComputedStyle(document.querySelector(`#section-${i+1}`)).marginLeft;
        window.scrollTo({
            left: document.querySelector(`#section-${i+1}`).getBoundingClientRect().left+marginLeft,
            top: document.querySelector(`#section-${i+1}`).getBoundingClientRect().top,
            behavior: "smooth",
        });
    });
});