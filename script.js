const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

/* CONTACT FORM */

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Message Sent Successfully!");

    form.reset();

});

/* SCROLL ANIMATION */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach((section) => {

        const top = window.scrollY;
        const offset = section.offsetTop - 300;
        const height = section.offsetHeight;

        if(top >= offset && top < offset + height){

            section.classList.add("show");
        }

    });

});