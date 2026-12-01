
const gameFrame = document.getElementById("gameFrame");
const gameContainer = document.querySelector(".game-container");
const gameLoading = document.getElementById("gameLoading");
const gameStatus = document.getElementById("gameStatus");

const reloadButton = document.getElementById("reloadGame");
const fullscreenButton = document.getElementById("fullscreenButton");

const GAME_URL = "https://polytrack-online.github.io/file/";

// LOAD GAME
function loadGame() {

  gameLoading.classList.add("visible");
  gameStatus.textContent = "Loading game...";

  gameFrame.src = GAME_URL;

}

// IFRAME LOAD EVENT
gameFrame.addEventListener("load", () => {

  gameLoading.classList.remove("visible");

  gameStatus.textContent =
    "Game frame loaded - click inside to play";

});

// RELOAD GAME
reloadButton.addEventListener("click", () => {

  gameStatus.textContent = "Reloading game...";

  gameLoading.classList.add("visible");

  gameFrame.src = "about:blank";

  setTimeout(() => {
    gameFrame.src = GAME_URL;
  }, 150);

});

// FULLSCREEN
fullscreenButton.addEventListener("click", async () => {

  try {

    if (!document.fullscreenElement) {

      await gameContainer.requestFullscreen();

    } else {

      await document.exitFullscreen();

    }

  } catch (error) {

    console.error("Fullscreen error:", error);

    gameStatus.textContent =
      "Fullscreen is not supported by this browser.";

  }

});

// FULLSCREEN BUTTON TEXT
document.addEventListener("fullscreenchange", () => {

  fullscreenButton.textContent =
    document.fullscreenElement
      ? "✕ Exit Fullscreen"
      : "⛶ Fullscreen";

});

// COPYRIGHT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();

// INITIALIZE
loadGame();
