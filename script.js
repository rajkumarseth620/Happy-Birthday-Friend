/* =========================================
   HAPPY BIRTHDAY ANISHA ❤️
   COMPLETE WORKING JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTS
    // =====================================

    const loader = document.getElementById("loader");

    const heartContainer =
        document.getElementById("hearts-container");

    const roseContainer =
        document.getElementById("roses-container");

    const particles =
        document.querySelector(".particles");

    const giftButton =
        document.getElementById("giftButton");

    const giftBox =
        document.getElementById("giftBox");

    const letter =
        document.getElementById("letterSection");

    const closeButton =
        document.getElementById("closeLetter");

    const cursor =
        document.getElementById("cursor-glow");

    const title =
        document.querySelector(".title");


    // =====================================
    // LOADER
    // =====================================

    function hideLoader() {

        if (loader) {
            loader.classList.add("hide");
        }

    }

    // Hide after page initialization.
    setTimeout(hideLoader, 1200);

    // Extra safety: never leave the loader stuck.
    window.addEventListener("load", hideLoader);

    // Final fallback.
    setTimeout(hideLoader, 4000);


    // =====================================
    // FLOATING HEARTS
    // =====================================

    function createHeart() {

        if (!heartContainer) return;

        const heart = document.createElement("div");

        heart.className = "floating-heart";
        heart.innerHTML = "❤";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            (18 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (7 + Math.random() * 5) + "s";

        heart.style.opacity =
            Math.random() * 0.6 + 0.3;

        heartContainer.appendChild(heart);

        setTimeout(() => heart.remove(), 13000);

    }

    setInterval(createHeart, 650);


    // =====================================
    // FLOATING ROSES
    // =====================================

    function createRose() {

        if (!roseContainer) return;

        const rose = document.createElement("div");

        rose.className = "floating-rose";
        rose.innerHTML = "🌹";

        rose.style.left =
            Math.random() * 100 + "%";

        rose.style.fontSize =
            (25 + Math.random() * 25) + "px";

        rose.style.animationDuration =
            (9 + Math.random() * 5) + "s";

        roseContainer.appendChild(rose);

        setTimeout(() => rose.remove(), 15000);

    }

    setInterval(createRose, 2200);


    // =====================================
    // PARTICLES
    // =====================================

    if (particles) {

        for (let i = 0; i < 65; i++) {

            const particle = document.createElement("span");

            particle.style.left =
                Math.random() * 100 + "%";

            particle.style.animationDuration =
                (7 + Math.random() * 8) + "s";

            particle.style.animationDelay =
                Math.random() * 8 + "s";

            particles.appendChild(particle);

        }

    }


    // =====================================
    // CURSOR GLOW
    // =====================================

    if (cursor && window.matchMedia("(pointer: fine)").matches) {

        document.addEventListener("mousemove", (event) => {

            cursor.style.left = event.clientX + "px";
            cursor.style.top = event.clientY + "px";

        });

    }


    // =====================================
    // SMOOTH SCROLL TO GIFT BOX
    // =====================================

    if (giftButton && giftBox) {

        giftButton.addEventListener("click", () => {

            const boxPosition =
                giftBox.getBoundingClientRect().top +
                window.scrollY;

            const scrollPosition =
                boxPosition -
                (window.innerHeight / 2) +
                (giftBox.offsetHeight / 2);

            window.scrollTo({
                top: Math.max(0, scrollPosition),
                behavior: "smooth"
            });

        });

    }


    // =====================================
    // GIFT BOX OPEN
    // =====================================

    let giftOpened = false;

    if (giftBox && letter) {

        giftBox.addEventListener("click", () => {

            if (giftOpened) return;

            giftOpened = true;

            giftBox.classList.add("open");

            createHeartBurst();

            setTimeout(() => {

                letter.classList.remove("hidden");

            }, 800);

        });

    }


    // =====================================
    // CLOSE BIRTHDAY LETTER
    // =====================================

    function closeLetter() {

        if (letter) {
            letter.classList.add("hidden");
        }

    }

    if (closeButton) {

        closeButton.addEventListener("click", closeLetter);

    }

    if (letter) {

        letter.addEventListener("click", (event) => {

            if (event.target === letter) {
                closeLetter();
            }

        });

    }

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeLetter();
        }

    });


    // =====================================
    // HEART BURST
    // =====================================

    function createHeartBurst() {

        if (!giftBox) return;

        const rect = giftBox.getBoundingClientRect();

        const centerX =
            rect.left + rect.width / 2;

        const centerY =
            rect.top + rect.height / 2;

        for (let i = 0; i < 18; i++) {

            const heart = document.createElement("div");

            heart.className = "burst-heart";
            heart.innerHTML = "❤️";

            heart.style.left = centerX + "px";
            heart.style.top = centerY + "px";

            const x = (Math.random() - 0.5) * 250;
            const y = (Math.random() - 0.5) * 250;

            heart.style.setProperty("--x", x + "px");
            heart.style.setProperty("--y", y + "px");

            heart.style.fontSize =
                (15 + Math.random() * 20) + "px";

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 1600);

        }

    }


    // =====================================
    // COUNTDOWN
    // BIRTHDAY: 7 DECEMBER
    // =====================================

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    function getNextBirthday() {

        const now = new Date();

        let year = now.getFullYear();

        let target = new Date(
            year,
            11,
            7,
            23,
            59,
            59
        );

        if (now > target) {

            target = new Date(
                year + 1,
                11,
                7,
                23,
                59,
                59
            );

        }

        return target;

    }

    const birthday = getNextBirthday();

    function updateCountdown() {

        const now = new Date();

        const difference = birthday - now;

        if (difference <= 0) {

            if (daysElement) daysElement.textContent = "00";
            if (hoursElement) hoursElement.textContent = "00";
            if (minutesElement) minutesElement.textContent = "00";
            if (secondsElement) secondsElement.textContent = "00";

            return;

        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        if (daysElement) {
            daysElement.textContent =
                String(days).padStart(2, "0");
        }

        if (hoursElement) {
            hoursElement.textContent =
                String(hours).padStart(2, "0");
        }

        if (minutesElement) {
            minutesElement.textContent =
                String(minutes).padStart(2, "0");
        }

        if (secondsElement) {
            secondsElement.textContent =
                String(seconds).padStart(2, "0");
        }

    }

    updateCountdown();

    setInterval(updateCountdown, 1000);


    // =====================================
    // RANDOM TITLE GLOW
    // =====================================

    if (title) {

        const colors = [
            "#ffffff",
            "#ff4d6d",
            "#ff8fab",
            "#ffd6de"
        ];

        setInterval(() => {

            const randomColor =
                colors[Math.floor(Math.random() * colors.length)];

            title.style.filter =
                `drop-shadow(0 0 15px ${randomColor})`;

        }, 2000);

    }


    // =====================================
    // CONSOLE MESSAGE
    // =====================================

    console.log("❤️ Happy Birthday Anisha ❤️");

});