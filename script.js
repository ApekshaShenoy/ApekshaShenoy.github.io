/* =====================================
   APEKSHA PORTFOLIO INTERACTIONS
===================================== */

/* MOBILE NAVIGATION */

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger) {

hamburger.addEventListener("click", () => {

navLinks.classList.toggle("open");
hamburger.classList.toggle("active");

});

}

/* CLOSE MENU AFTER CLICK */

document.querySelectorAll("#nav-links a").forEach(link => {

link.addEventListener("click", () => {

navLinks.classList.remove("open");
hamburger.classList.remove("active");

});

});


/* SMOOTH SCROLL */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e) {

const target = document.querySelector(this.getAttribute("href"));

if(target){

e.preventDefault();

target.scrollIntoView({
behavior: "smooth",
block: "start"
});

}

});

});


/* NAVBAR SHADOW ON SCROLL */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

if (window.scrollY > 10) {

navbar.style.boxShadow = "0 6px 20px rgba(0,0,0,0.35)";

} else {

navbar.style.boxShadow = "none";

}

});


/* SKILL BAR ANIMATION */

const skillBars = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

const bar = entry.target;
const width = bar.style.getPropertyValue("--w");

bar.style.width = width;

}

});

}, { threshold: 0.4 });

skillBars.forEach(bar => skillObserver.observe(bar));


/* TYPING EFFECT FOR NOTEBOOK OUTPUT */

const typingElement = document.querySelector(".typing");

if(typingElement){

const text = typingElement.textContent;
typingElement.textContent = "";

let index = 0;

function type(){

if(index < text.length){

typingElement.textContent += text.charAt(index);
index++;

setTimeout(type, 35);

}

}

setTimeout(type, 700);

}


/* HERO BADGE FLOAT ANIMATION */

const badges = document.querySelectorAll(".badge");

badges.forEach((badge, i) => {

let direction = 1;

setInterval(() => {

badge.style.transform =
`translateY(${direction * 6}px)`;

direction *= -1;

}, 2500 + i * 400);

});


/* SIMPLE FADE-IN ANIMATION */

const faders = document.querySelectorAll("section");

const fadeObserver = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.style.opacity = 1;
entry.target.style.transform = "translateY(0)";
}

});

}, { threshold: .15 });

faders.forEach(section => {

section.style.opacity = 0;
section.style.transform = "translateY(40px)";
section.style.transition = "all .7s ease";

fadeObserver.observe(section);

});
