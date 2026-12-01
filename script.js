
// ===================================
// POLYTRACK PLAY - WEBSITE SETTINGS
// ===================================

// Your PolyTrack game URL
const EMBED_URL = "https://polytrack-online.github.io/file/";

// Game elements
const gameFrame = document.getElementById("gameFrame");
const gameWrapper = document.getElementById("gameWrapper");
const gamePlaceholder = document.getElementById("gamePlaceholder");
const fullscreenButton = document.getElementById("fullscreenButton");

// Load PolyTrack game
function loadGame() {
  try {
    const url = new URL(EMBED_URL);

    if (url.protocol !== "https:") {
      throw new Error("HTTPS URL required.");
    }

    gameFrame.src = url.href;
    gameWrapper.classList.add("active");
    gamePlaceholder.style.display = "none";

  } catch (error) {
    console.error("Game URL error:", error);
    gamePlaceholder.style.display = "grid";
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
    console.error("Fullscreen error:", error);
  }
});

// Update fullscreen button
document.addEventListener("fullscreenchange", () => {
  fullscreenButton.textContent =
    document.fullscreenElement
      ? "✕ Exit Fullscreen"
      : "⛶ Fullscreen";
});

// Automatic copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Initialize game
loadGame();
