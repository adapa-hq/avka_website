/* =========================
   AVKA SOLUTIONS
   JAVASCRIPT
========================= */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");
        menuToggle.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}


/* CLOSE MENU AFTER CLICKING A LINK */

document.querySelectorAll(".nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* NAVBAR SCROLL EFFECT */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function() {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(8,8,8,0.98)";
        navbar.style.boxShadow = "0 5px 25px rgba(0,0,0,0.3)";

    } else {

        navbar.style.background = "rgba(8,8,8,0.96)";
        navbar.style.boxShadow = "none";

    }

});


/* SMOOTH SCROLL */

document.querySelectorAll('a[href^="#"]').forEach(function(link) {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* SCROLL REVEAL ANIMATIONS */

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


document.querySelectorAll(
    ".about-content, .service-card, .why-card, .approach-card, .contact-content"
).forEach(function(element) {

    element.classList.add("reveal");

    observer.observe(element);

});


/* AUTOMATIC COPYRIGHT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* CONSOLE MESSAGE */

console.log(
    "%c AVKA SOLUTIONS ",
    "background:#d4af65;color:#080808;font-size:20px;font-weight:bold;padding:10px;"
);

console.log("Technology That Moves Your Business Forward.");