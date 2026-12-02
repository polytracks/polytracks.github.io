
const $ = (selector) => document.querySelector(selector);

const frame = $("#polytrack-frame");
const shell = $("#game-frame-shell");

// LIKE BUTTON
const likeButton = $("#like-button");
const likeCount = $("#like-count");

if (likeButton && likeCount) {
  const liked = localStorage.getItem("polytrack-liked") === "true";

  likeButton.setAttribute("aria-pressed", String(liked));

  const icon = likeButton.querySelector("span");
  if (icon) icon.textContent = liked ? "♥" : "♡";

  likeCount.textContent = liked ? "1" : "0";

  likeButton.addEventListener("click", () => {
    const next = likeButton.getAttribute("aria-pressed") !== "true";

    likeButton.setAttribute("aria-pressed", String(next));

    if (icon) icon.textContent = next ? "♥" : "♡";

    likeCount.textContent = next ? "1" : "0";

    localStorage.setItem("polytrack-liked", String(next));
  });
}

// FAVORITE BUTTON
const favoriteButton = $("#favorite-button");

if (favoriteButton) {
  const saved = localStorage.getItem("polytrack-favorite") === "true";

  favoriteButton.setAttribute("aria-pressed", String(saved));

  const icon = favoriteButton.querySelector("span");
  if (icon) icon.textContent = saved ? "★" : "☆";

  favoriteButton.addEventListener("click", () => {
    const next = favoriteButton.getAttribute("aria-pressed") !== "true";

    favoriteButton.setAttribute("aria-pressed", String(next));

    if (icon) icon.textContent = next ? "★" : "☆";

    localStorage.setItem("polytrack-favorite", String(next));
  });
}

// SHARE BUTTON
$("#share-button")?.addEventListener("click", async () => {
  const shareData = {
    title: document.title,
    text: "Play PolyTrack and explore racing guides.",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(window.location.href);
    }
  } catch (error) {
    if (error?.name !== "AbortError") {
      console.error("Sharing failed:", error);
    }
  }
});

// FULLSCREEN BUTTON
$("#fullscreen-button")?.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (shell?.requestFullscreen) {
      await shell.requestFullscreen();
    } else if (frame?.requestFullscreen) {
      await frame.requestFullscreen();
    }
  } catch (error) {
    console.error("Fullscreen failed:", error);
  }
});

// RESTART BUTTON
$("#restart-button")?.addEventListener("click", () => {
  if (!frame) return;

  const current = frame.src;

  frame.src = "about:blank";

  window.setTimeout(() => {
    frame.src = current;
  }, 80);
});

// MOBILE MENU
$("#mobile-menu-button")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const nav = $("#main-nav");

  const open = button.getAttribute("aria-expanded") !== "true";

  button.setAttribute("aria-expanded", String(open));

  nav?.classList.toggle("is-open", open);
});

// SEARCH
$("#site-search")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const query = $("#search-input")?.value.trim().toLowerCase();

  if (!query) return;

  const matches = [
    ...document.querySelectorAll(
      "main h1, main h2, main h3, .game-card h3"
    )
  ].filter((element) =>
    element.textContent.toLowerCase().includes(query)
  );

  if (matches.length) {
    matches[0].scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    matches[0].setAttribute("tabindex", "-1");
    matches[0].focus({ preventScroll: true });
  }
});

// FOOTER YEAR
const year = $("#current-year");

if (year) {
  year.textContent = new Date().getFullYear();
}
