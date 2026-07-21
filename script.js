/*=========================================================
            HAPPY BIRTHDAY KHUSHI ❤️
                SCRIPT.JS PART - 1
=========================================================*/


// =========================================
// LOADER
// =========================================

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader = document.getElementById("loader");

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 2000);

});


// =========================================
// MUSIC BUTTON
// =========================================

// const music = document.getElementById("birthdayMusic");

// const musicBtn = document.getElementById("music-btn");

// let musicPlaying = false;

// musicBtn.addEventListener("click", () => {

//     if (!musicPlaying) {

//         music.play();

//         musicBtn.innerHTML =
//             '<i class="fa-solid fa-pause"></i>';

//         musicPlaying = true;

//     }

//     else {

//         music.pause();

//         musicBtn.innerHTML =
//             '<i class="fa-solid fa-music"></i>';

//         musicPlaying = false;

//     }

// });


// =========================================
// FLOATING HEARTS ❤️
// =========================================

const heartContainer =
    document.getElementById("hearts-container");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (20 + Math.random() * 30) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 6) + "s";

    heart.style.opacity =
        Math.random();

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 300);


// =========================================
// FLOATING ROSES 🌹
// =========================================

const roseContainer =
    document.getElementById("roses-container");

function createRose() {

    const rose = document.createElement("div");

    rose.className = "rose";

    rose.innerHTML = "🌹";

    rose.style.left = Math.random() * 100 + "%";

    rose.style.fontSize =
        (30 + Math.random() * 30) + "px";

    rose.style.animationDuration =
        (7 + Math.random() * 6) + "s";

    roseContainer.appendChild(rose);

    setTimeout(() => {

        rose.remove();

    }, 13000);

}

setInterval(createRose, 1800);


// =========================================
// PARTICLES
// =========================================

const particles = document.querySelector(".particles");

for (let i = 0; i < 100; i++) {

    const p = document.createElement("span");

    p.style.left = Math.random() * 100 + "%";

    p.style.animationDuration =
        (6 + Math.random() * 8) + "s";

    p.style.animationDelay =
        Math.random() * 5 + "s";

    particles.appendChild(p);

}


// =========================================
// CURSOR GLOW
// =========================================

const cursor =
    document.getElementById("cursor-glow");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});


// =========================================
// GIFT BOX OPEN
// =========================================

const giftBox =
    document.getElementById("giftBox");

const letter =
    document.getElementById("letterSection");

giftBox.addEventListener("click", () => {

    // Open the gift only once
    giftBox.classList.add("open");

    // Show popup after opening animation
    setTimeout(() => {

        letter.classList.remove("hidden");

    }, 800);

});


// =========================================
// BUTTON OPEN
// =========================================

const btn =
    document.getElementById("giftButton");

btn.addEventListener("click", () => {

    giftBox.scrollIntoView({

        behavior: "smooth"

    });

});


// =========================================
// TITLE ANIMATION
// =========================================

const title =
    document.querySelector(".title");

setInterval(() => {

    title.style.transform =
        "scale(1.03)";

    setTimeout(() => {

        title.style.transform =
            "scale(1)";

    }, 400);

}, 2500);


// =========================================
// BALLOON RANDOM MOVEMENT
// =========================================

const balloons =
    document.querySelectorAll(".balloon");

balloons.forEach(balloon => {

    setInterval(() => {

        const x =
            (Math.random() * 10) - 5;

        balloon.style.transform =
            `translateX(${x}px)`;

    }, 2500);

});


// =========================================
// CONSOLE MESSAGE ❤️
// =========================================

console.log(
    "❤️ Happy Birthday Khushi ❤️"
);

/*=========================================================
            HAPPY BIRTHDAY KHUSHI ❤️
                SCRIPT.JS PART - 2
=========================================================*/


// =========================================
// LOVE LETTER ANIMATION
// =========================================



// =========================================le
// COUNTDOWN
// =========================================

const birthday = new Date();

birthday.setHours(23, 59, 59, 999);

function updateCountdown() {

    const now = new Date();

    const diff = birthday - now;

    if (diff <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;

    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");

}

setInterval(updateCountdown, 1000);

updateCountdown();


// =========================================
// HEART BURST
// =========================================

function heartBurst(x, y) {

    for (let i = 0; i < 18; i++) {

        const h = document.createElement("div");

        h.innerHTML = "❤️";

        h.style.position = "fixed";

        h.style.left = x + "px";

        h.style.top = y + "px";

        h.style.pointerEvents = "none";

        h.style.fontSize = (18 + Math.random() * 18) + "px";

        h.style.zIndex = "9999";

        document.body.appendChild(h);

        const angle = Math.random() * Math.PI * 2;
        const distance = 80 + Math.random() * 120;

        h.animate([

            {
                transform: "translate(0,0) scale(1)",
                opacity: 1
            },

            {
                transform: `translate(${Math.cos(angle) * distance}px,${Math.sin(angle) * distance}px) scale(0.2)`,
                opacity: 0
            }

        ], {

            duration: 1800,
            easing: "ease-out"

        });

        setTimeout(() => h.remove(), 1800);

    }

}

giftBox.addEventListener("click", (e) => {

    const rect = giftBox.getBoundingClientRect();

    heartBurst(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
    );

});


// =========================================
// AUTO HEART RAIN
// =========================================

setInterval(() => {

    const h = document.createElement("div");

    h.innerHTML = "💖";

    h.style.position = "fixed";

    h.style.left = Math.random() * window.innerWidth + "px";

    h.style.top = "-50px";

    h.style.fontSize = (18 + Math.random() * 25) + "px";

    h.style.pointerEvents = "none";

    h.style.zIndex = "999";

    document.body.appendChild(h);

    h.animate([

        {
            transform: "translateY(0) rotate(0deg)",
            opacity: 1
        },

        {
            transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`,
            opacity: 0
        }

    ], {

        duration: 5000 + Math.random() * 2000,
        easing: "linear"

    });

    setTimeout(() => h.remove(), 7000);

}, 700);


// =========================================
// BUTTON RIPPLE
// =========================================



// =========================================
// CAKE GLOW EFFECT
// =========================================

const cake = document.querySelector(".cake");

if (cake) {

    setInterval(() => {

        cake.style.filter =
            "drop-shadow(0 0 25px rgba(255,255,255,.5)) drop-shadow(0 0 50px rgba(255,0,80,.6))";

        setTimeout(() => {

            cake.style.filter = "";

        }, 900);

    }, 2500);

}


// =========================================
// RANDOM TITLE COLOR GLOW
// =========================================

const colors = [
    "#ffffff",
    "#ff4d6d",
    "#ff8fab",
    "#ffd6de"
];

setInterval(() => {

    title.style.textShadow =
        `0 0 20px ${colors[Math.floor(Math.random() * colors.length)]}`;

}, 1800);


// =========================================
// HAPPY BIRTHDAY MESSAGE
// =========================================

setTimeout(() => {

    console.log("🎂 Happy Birthday Khushi ❤️");
    console.log("May your life always be filled with love, happiness and success!");

}, 3000);

const closeBtn = document.getElementById("closeLetter");

if (closeBtn) {

    closeBtn.onclick = () => {

        letter.classList.add("hidden");

    }

}