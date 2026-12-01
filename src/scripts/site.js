const $ = (selector) => document.querySelector(selector);

const frame = $("#polytrack-frame");
const shell = $("#game-frame-shell");
const status = $("#toolbar-status");

function announce(message) {
  if (status) {
    status.textContent = message;
    window.setTimeout(() => { if (status.textContent === message) status.textContent = ""; }, 2600);
  }
}

const likeButton = $("#like-button");
const likeCount = $("#like-count");
if (likeButton && likeCount) {
  const liked = localStorage.getItem("polytrack-liked") === "true";
  likeButton.setAttribute("aria-pressed", String(liked));
  likeButton.querySelector("span").textContent = liked ? "♥" : "♡";
  likeCount.textContent = liked ? "1" : "0";
  likeButton.addEventListener("click", () => {
    const next = likeButton.getAttribute("aria-pressed") !== "true";
    likeButton.setAttribute("aria-pressed", String(next));
    likeButton.querySelector("span").textContent = next ? "♥" : "♡";
    likeCount.textContent = next ? "1" : "0";
    localStorage.setItem("polytrack-liked", String(next));
    announce(next ? "Liked on this device" : "Like removed");
  });
}

const favoriteButton = $("#favorite-button");
if (favoriteButton) {
  const saved = localStorage.getItem("polytrack-favorite") === "true";
  favoriteButton.setAttribute("aria-pressed", String(saved));
  favoriteButton.querySelector("span").textContent = saved ? "★" : "☆";
  favoriteButton.addEventListener("click", () => {
    const next = favoriteButton.getAttribute("aria-pressed") !== "true";
    favoriteButton.setAttribute("aria-pressed", String(next));
    favoriteButton.querySelector("span").textContent = next ? "★" : "☆";
    localStorage.setItem("polytrack-favorite", String(next));
    announce(next ? "Saved in this browser" : "Removed from saved games");
  });
}

$("#share-button")?.addEventListener("click", async () => {
  const shareData = { title: document.title, text: "Play PolyTrack and explore racing guides.", url: window.location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else { await navigator.clipboard.writeText(window.location.href); announce("Page link copied"); }
  } catch (error) {
    if (error?.name !== "AbortError") announce("Unable to share from this browser");
  }
});

$("#fullscreen-button")?.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await (shell?.requestFullscreen?.() ?? frame?.requestFullscreen?.());
  } catch { announce("Fullscreen is not available here"); }
});

$("#restart-button")?.addEventListener("click", () => {
  if (!frame) return;
  const current = frame.src;
  frame.src = "about:blank";
  window.setTimeout(() => { frame.src = current; }, 80);
  announce("Reloading game");
});

$("#mobile-menu-button")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = $("#main-nav");
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  nav?.classList.toggle("is-open", open);
});

$("#site-search")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = $("#search-input")?.value.trim().toLowerCase();
  if (!query) return;
  const matches = [...document.querySelectorAll("main h1, main h2, main h3, .game-card h3")]
    .filter((el) => el.textContent.toLowerCase().includes(query));
  if (matches.length) {
    matches[0].scrollIntoView({ behavior: "smooth", block: "center" });
    matches[0].setAttribute("tabindex", "-1");
    matches[0].focus({ preventScroll: true });
    announce(`${matches.length} matching section${matches.length === 1 ? "" : "s"} found`);
  } else announce("No matching section found on this page");
});

const year = $("#current-year");
if (year) year.textContent = new Date().getFullYear();
