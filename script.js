
// ===================================
// POLYTRACK PLAY - WEBSITE SETTINGS
// ===================================

// Paste your actual PolyTrack embed URL below.
const EMBED_URL = "PASTE_YOUR_EMBED_LINK_HERE";

// Game elements
const gameFrame = document.getElementById("gameFrame");
const gameWrapper = document.getElementById("gameWrapper");
const gamePlaceholder = document.getElementById("gamePlaceholder");
const fullscreenButton = document.getElementById("fullscreenButton");

// Load the embedded game
function loadGame() {

  if (
    !EMBED_URL ||
    EMBED_URL === "PASTE_YOUR_EMBED_LINK_HERE"
  ) {
    gamePlaceholder.style.display = "grid";
    return;
  }

  try {
    const url = new URL(EMBED_URL);

    if (!["https:", "http:"].includes(url.protocol)) {
      throw new Error("Invalid embed URL");
    }

    gameFrame.src = url.href;
    gameWrapper.classList.add("active");
    gamePlaceholder.style.display = "none";

  } catch (error) {
    gamePlaceholder.style.display = "grid";
    console.error("Please check your PolyTrack embed URL.", error);
  }
}

// Fullscreen functionality
fullscreenButton.addEventListener("click", async () => {

  try {

    if (!document.fullscreenElement) {
      await gameWrapper.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }

  } catch (error) {
    console.error("Fullscreen is unavailable:", error);
  }

});

// Update fullscreen button text
document.addEventListener("fullscreenchange", () => {

  fullscreenButton.textContent =
    document.fullscreenElement
      ? "✕ Exit Fullscreen"
      : "⛶ Fullscreen";

});

// Update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Initialize website
loadGame();
