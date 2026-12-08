// KWB Portfolio JavaScript

// Reveal elements when scrolling
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

// Observe sections and service cards
document.querySelectorAll(
    "section, .service"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Current year
const year = new Date().getFullYear();

document.querySelectorAll("footer p").forEach(p => {
    p.innerHTML = p.innerHTML.replace(
        "2026", year
    );
});

console.log("KWB Portfolio Loaded Successfully!");