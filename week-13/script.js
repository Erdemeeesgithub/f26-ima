let intro = document.querySelector(".intro");

if (intro) {
    document.body.style.overflow = "hidden";
    let comeIn = intro.querySelector(".come-in");
    comeIn.focus();

    comeIn.addEventListener("click", function () {
        intro.classList.add("gone");
        document.body.style.overflow = "";
        startRain();

        setTimeout(function () {
            intro.remove();
        }, 800);
    });
} else {
    startRain();
}

let nav = document.querySelector("nav");
let menuBtn = document.querySelector(".menu-btn");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
    menuBtn.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

let emailBtn = document.querySelector("#email");

if (emailBtn) {
    emailBtn.addEventListener("click", function () {
        navigator.clipboard.writeText("berdemdelgerekh@gmail.com");
        emailBtn.textContent = "copied! ♡";

        setTimeout(function () {
            emailBtn.textContent = "copy my email ♡";
        }, 2000);
    });
}

let notes = document.querySelectorAll(".note");
let popup = document.querySelector(".popup");
let lastNote = null;

function openPopup(note) {
    popup.querySelector(".post-title").textContent = note.querySelector("h3").textContent;
    popup.querySelector(".post-sub").textContent = note.querySelector("p").textContent;
    popup.querySelector(".post-body").innerHTML = note.querySelector(".details").innerHTML;

    popup.classList.add("open");
    document.body.style.overflow = "hidden";

    lastNote = note;
    popup.querySelector(".close").focus();
}

notes.forEach(function (note) {
    note.setAttribute("tabindex", "0");
    note.setAttribute("role", "button");

    note.addEventListener("click", function () {
        openPopup(note);
    });

    note.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openPopup(note);
        }
    });
});

function closePopup() {
    popup.classList.remove("open");
    document.body.style.overflow = "";

    if (lastNote) {
        lastNote.focus();
    }
}

if (popup) {
    popup.querySelector(".close").addEventListener("click", closePopup);

    popup.addEventListener("click", function (event) {
        if (event.target === popup) {
            closePopup();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && popup.classList.contains("open")) {
            closePopup();
        }
    });
}

let revealItems = document.querySelectorAll(".reveal");

let observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealItems.forEach(function (item, i) {
    item.style.setProperty("--delay", (i % 3) * 0.12 + "s");
    observer.observe(item);
});

function startRain() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    let emojis = ["🌸", "🍓", "🎀", "💗", "🍏", "🦋", "⭐", "🌷", "✨", "🐝", "🍀", "💌"];

    for (let i = 0; i < 80; i++) {
        let emoji = document.createElement("span");
        emoji.className = "emoji";
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        emoji.style.left = Math.random() * 100 + "vw";
        emoji.style.fontSize = 20 + Math.random() * 25 + "px";
        emoji.style.animationDuration = 2 + Math.random() * 2 + "s";
        emoji.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(emoji);

        emoji.addEventListener("animationend", function () {
            emoji.remove();
        });
    }
}

let friends = [
    { src: "img/p15.png", type: "right flap" },
    { src: "img/p8.png", type: "right flap" },
    { src: "img/p12.png", type: "right" },
    { src: "img/p14.png", type: "left" },
];

friends.forEach(function (friend) {
    let floater = document.createElement("div");
    floater.className = "floater " + friend.type;

    let img = document.createElement("img");
    img.src = friend.src;
    img.alt = "";
    floater.appendChild(img);

    let duration = 25 + Math.random() * 20;
    floater.style.top = 10 + Math.random() * 70 + "vh";
    floater.style.animationDuration = duration + "s";
    floater.style.animationDelay = -Math.random() * duration + "s";

    document.body.appendChild(floater);
});