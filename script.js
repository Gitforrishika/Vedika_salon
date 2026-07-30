const slides = Array.from(document.querySelectorAll(".slide"));
const nextButton = document.querySelector("#next");
const prevButton = document.querySelector("#prev");
const dotsContainer = document.querySelector(".slider-dots");
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const navbar = document.querySelector(".navbar");
const revealItems = document.querySelectorAll("[data-reveal]");
const pageImages = document.querySelectorAll("img");

let currentIndex = 0;
let autoplayId;
let dots = [];

function createImageFallback(label) {
    const safeLabel = (label || "Vedika Beauty")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">
            <defs>
                <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f2d7c6" />
                    <stop offset="100%" stop-color="#c98662" />
                </linearGradient>
            </defs>
            <rect width="800" height="520" fill="url(#bg)" />
            <circle cx="652" cy="118" r="84" fill="rgba(255,255,255,0.22)" />
            <circle cx="138" cy="402" r="110" fill="rgba(255,255,255,0.14)" />
            <text x="50%" y="46%" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="34">Vedika Beauty Salon</text>
            <text x="50%" y="56%" text-anchor="middle" fill="#fff7f2" font-family="Arial, sans-serif" font-size="20">${safeLabel}</text>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function updateDots() {
    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentIndex);
        dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
    });
}

function showSlide(targetIndex) {
    if (!slides.length) {
        return;
    }

    slides[currentIndex].classList.remove("active");
    currentIndex = (targetIndex + slides.length) % slides.length;
    slides[currentIndex].classList.add("active");
    updateDots();
}

function startAutoplay() {
    stopAutoplay();
    autoplayId = window.setInterval(() => {
        showSlide(currentIndex + 1);
    }, 5000);
}

function stopAutoplay() {
    if (autoplayId) {
        window.clearInterval(autoplayId);
    }
}

if (nextButton && prevButton && slides.length) {
    if (dotsContainer) {
        dots = slides.map((_, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "slider-dot";
            dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
            dot.addEventListener("click", () => {
                showSlide(index);
                startAutoplay();
            });
            dotsContainer.appendChild(dot);
            return dot;
        });
        updateDots();
    }

    nextButton.addEventListener("click", () => {
        showSlide(currentIndex + 1);
        startAutoplay();
    });

    prevButton.addEventListener("click", () => {
        showSlide(currentIndex - 1);
        startAutoplay();
    });

    startAutoplay();
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

if (navbar) {
    const syncNavbar = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 16);
    };

    syncNavbar();
    window.addEventListener("scroll", syncNavbar, { passive: true });
}

if (revealItems.length) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.18,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
}

if (pageImages.length) {
    pageImages.forEach((image) => {
        image.loading = "lazy";
        image.decoding = "async";

        const applyFallback = () => {
            image.onerror = null;
            image.src = createImageFallback(image.alt);
        };

        if (!image.getAttribute("src")) {
            applyFallback();
            return;
        }

        image.addEventListener("error", applyFallback, { once: true });
    });
}
