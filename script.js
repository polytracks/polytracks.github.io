
/* =====================================================
   POLYTRACK - WEBSITE FUNCTIONALITY
===================================================== */

"use strict";


/* ================= CONFIGURATION ================= */

const GAME_URL = "https://polytrack-online.github.io/file/";

const GAME_TIMEOUT = 15000;


/* ================= DOM ELEMENTS ================= */

const gameFrame = document.getElementById("gameFrame");

const gameStage = document.getElementById("gameStage");

const gameLoading = document.getElementById("gameLoading");

const gameError = document.getElementById("gameError");

const gameStatus = document.getElementById("gameStatus");

const reloadButton = document.getElementById("reloadGame");

const fullscreenButton = document.getElementById("fullscreenButton");

const mobileMenuButton = document.getElementById("mobileMenuButton");

const mainNav = document.getElementById("mainNav");

const currentYear = document.getElementById("currentYear");


/* ================= GAME STATE ================= */

let loadingTimer = null;

let isGameLoaded = false;


/* ================= GAME LOADING ================= */

function showLoading() {

  isGameLoaded = false;

  gameLoading.classList.remove("hidden");

  gameError.hidden = true;

  gameStatus.textContent = "Loading PolyTrack...";

  if (loadingTimer) {
    clearTimeout(loadingTimer);
  }

  loadingTimer = setTimeout(() => {

    if (!isGameLoaded) {

      gameLoading.classList.add("hidden");

      gameError.hidden = false;

      gameStatus.textContent = "Game is taking longer than expected";

    }

  }, GAME_TIMEOUT);

}


function loadGame() {

  showLoading();

  gameFrame.src = GAME_URL;

}


/* ================= IFRAME EVENTS ================= */

gameFrame.addEventListener("load", () => {

  isGameLoaded = true;

  if (loadingTimer) {
    clearTimeout(loadingTimer);
    loadingTimer = null;
  }

  gameLoading.classList.add("hidden");

  gameError.hidden = true;

  gameStatus.textContent = "Game frame loaded · Click to play";

});


gameFrame.addEventListener("error", () => {

  if (loadingTimer) {
    clearTimeout(loadingTimer);
    loadingTimer = null;
  }

  gameLoading.classList.add("hidden");

  gameError.hidden = false;

  gameStatus.textContent = "Game loading problem";

});


/* ================= RELOAD BUTTON ================= */

reloadButton.addEventListener("click", () => {

  if (loadingTimer) {
    clearTimeout(loadingTimer);
    loadingTimer = null;
  }

  gameStatus.textContent = "Reloading PolyTrack...";

  showLoading();

  gameFrame.src = "about:blank";

  requestAnimationFrame(() => {

    gameFrame.src = GAME_URL;

  });

});


/* ================= FULLSCREEN ================= */

async function toggleFullscreen() {

  try {

    if (!document.fullscreenElement) {

      await gameStage.requestFullscreen();

    } else {

      await document.exitFullscreen();

    }

  } catch (error) {

    console.error("Fullscreen error:", error);

    gameStatus.textContent =
      "Fullscreen is unavailable in this browser.";

  }

}


fullscreenButton.addEventListener("click", toggleFullscreen);


/* ================= FULLSCREEN STATE ================= */

document.addEventListener("fullscreenchange", () => {

  const isFullscreen = Boolean(document.fullscreenElement);

  const icon = fullscreenButton.querySelector("span:first-child");

  const label = fullscreenButton.querySelector(".button-text");

  if (isFullscreen) {

    icon.textContent = "✕";

    label.textContent = "Exit Fullscreen";

    fullscreenButton.title = "Exit fullscreen";

  } else {

    icon.textContent = "⛶";

    label.textContent = "Fullscreen";

    fullscreenButton.title = "Enter fullscreen";

  }

});


/* ================= MOBILE NAVIGATION ================= */

mobileMenuButton.addEventListener("click", () => {

  const isOpen = mainNav.classList.toggle("open");

  mobileMenuButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});


/* CLOSE MENU AFTER NAVIGATION */

mainNav.querySelectorAll("a").forEach((link) => {

  link.addEventListener("click", () => {

    mainNav.classList.remove("open");

    mobileMenuButton.setAttribute(
      "aria-expanded",
      "false"
    );

  });

});


/* ================= ACTIVE NAVIGATION ================= */

const navLinks = document.querySelectorAll(".nav-link");

const observedSections = document.querySelectorAll(
  "#home, #game, #controls, #about"
);

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(

    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          navLinks.forEach((link) => {

            link.classList.remove("active");

            const target = link.getAttribute("href");

            if (target === `#${entry.target.id}`) {

              link.classList.add("active");

            }

          });

        }

      });

    },

    {
      rootMargin: "-25% 0px -65% 0px",
      threshold: 0
    }

  );

  observedSections.forEach((section) => {

    sectionObserver.observe(section);

  });

}


/* ================= COPYRIGHT ================= */

currentYear.textContent = new Date().getFullYear();


/* ================= INITIALIZE ================= */

loadGame();

console.log("PolyTrack website initialized.");

