
// ======================================
// MOBILE MENU
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
        });
    });
}

// ======================================
// SCROLL REVEAL
// ======================================

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(element => observer.observe(element));

// ======================================
// SCROLL PROGRESS
// ======================================

const progressBar = document.getElementById("scrollProgress");

function updateProgress() {
    const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = maxScroll > 0
        ? (window.scrollY / maxScroll) * 100
        : 0;

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }
}

// ======================================
// LUXURY BLING PARTICLES
// ======================================

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let lastScroll = window.scrollY;
let lastParticleTime = 0;
let lastShineTime = 0;

const light = document.createElement("div");
light.className = "scroll-light";
document.body.appendChild(light);

function createGlitter(x, y) {
    const particle = document.createElement("span");
    particle.className = "scroll-glitter";

    const size = 3 + Math.random() * 7;

    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.setProperty("--particle-size", size + "px");
    particle.style.setProperty("--move-x", (Math.random() - .5) * 100 + "px");
    particle.style.setProperty("--move-y", (Math.random() - .5) * 100 + "px");

    document.body.appendChild(particle);

    particle.addEventListener("animationend", () => {
        particle.remove();
    });
}

function createFlash(x, y) {
    const flash = document.createElement("span");
    flash.className = "scroll-flash";

    flash.style.left = x + "px";
    flash.style.top = y + "px";

    document.body.appendChild(flash);

    flash.addEventListener("animationend", () => {
        flash.remove();
    });
}

function updateScrollEffects() {
    updateProgress();

    if (reduceMotion) return;

    const currentScroll = window.scrollY;
    const delta = Math.abs(currentScroll - lastScroll);
    const now = performance.now();

    if (delta > 0) {
        // Particules uniquement pendant le défilement
        if (now - lastParticleTime > 45) {
            for (let i = 0; i < 3; i++) {
                createGlitter(
                    Math.random() * window.innerWidth,
                    Math.random() * window.innerHeight
                );
            }

            lastParticleTime = now;
        }

        // Éclat lumineux occasionnel
        if (now - lastShineTime > 450 && delta > 5) {
            createFlash(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );

            lastShineTime = now;
        }

        // Reflet lumineux qui suit le scroll
        light.style.left = (window.innerWidth * .5) + "px";
        light.style.top = (window.innerHeight * .5) + "px";
        light.style.opacity = ".9";
    } else {
        light.style.opacity = "0";
    }

    lastScroll = currentScroll;
}

let scrollFrame = false;

window.addEventListener("scroll", () => {
    if (!scrollFrame) {
        requestAnimationFrame(() => {
            updateScrollEffects();
            scrollFrame = false;
        });
        scrollFrame = true;
    }
}, { passive: true });

updateScrollEffects();

// ======================================
// FLOATING INGREDIENTS PARALLAX
// ======================================

const floatingIngredients = document.querySelectorAll(
    ".hero-scene .ingredient, .stage-item, .story-floating"
);

window.addEventListener("scroll", () => {
    if (reduceMotion) return;

    const scrollY = window.scrollY;

    floatingIngredients.forEach((item, index) => {
        const speed = .025 + (index % 4) * .012;
        const movement = scrollY * speed;

        item.style.setProperty("--parallax-y", movement + "px");
    });
}, { passive: true });

// ======================================
// HERO MOUSE DEPTH
// ======================================

const hero = document.querySelector(".hero");
const heroIngredients = document.querySelectorAll(".hero-scene .ingredient");

if (hero && window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    hero.addEventListener("pointermove", event => {
        const rect = hero.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;

        heroIngredients.forEach((item, index) => {
            const depth = 12 + index * 7;

            item.style.marginLeft = `${x * depth}px`;
            item.style.marginTop = `${y * depth}px`;
        });
    });
}
