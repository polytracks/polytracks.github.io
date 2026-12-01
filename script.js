(() => {
  "use strict";

  const frame = document.getElementById("gameFrame");
  const loading = document.getElementById("playerLoading");
  const errorPanel = document.getElementById("playerError");
  const reloadButton = document.getElementById("reloadGame");
  const fullscreenButton = document.getElementById("fullscreenGame");
  const openButton = document.getElementById("openGame");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("gameSearch");
  const gameCards = [...document.querySelectorAll(".game-card")];
  const searchEmpty = document.getElementById("searchEmpty");
  const gameUrl = "https://polytrack-online.github.io/file/";

  let loadingTimer;

  function showLoading() {
    loading.hidden = false;
    errorPanel.hidden = true;
    window.clearTimeout(loadingTimer);
    // Browsers do not expose cross-origin iframe failures reliably.
    // This message is a helpful fallback, not proof that loading failed.
    loadingTimer = window.setTimeout(() => {
      if (!loading.hidden) {
        loading.querySelector("span:last-child").textContent =
          "Still waiting? The external game host may be slow. You can open it in a new tab.";
      }
    }, 12000);
  }

  if (frame) {
    frame.addEventListener("load", () => {
      loading.hidden = true;
      errorPanel.hidden = true;
      window.clearTimeout(loadingTimer);
    });
    showLoading();
  }

  reloadButton?.addEventListener("click", () => {
    showLoading();
    if (frame) frame.src = gameUrl;
  });

  openButton?.addEventListener("click", () => {
    window.open(gameUrl, "_blank", "noopener,noreferrer");
  });

  fullscreenButton?.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (frame?.requestFullscreen) {
        await frame.requestFullscreen();
      } else if (frame?.parentElement?.requestFullscreen) {
        await frame.parentElement.requestFullscreen();
      }
    } catch (error) {
      console.warn("Fullscreen request was not allowed by this browser.", error);
    }
  });

  document.addEventListener("fullscreenchange", () => {
    const active = Boolean(document.fullscreenElement);
    const label = fullscreenButton?.querySelector("span");
    if (label) label.textContent = active ? "Exit fullscreen" : "Fullscreen";
    fullscreenButton?.setAttribute("title", active ? "Exit fullscreen" : "Enter fullscreen");
  });

  menuToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  function filterGames(query) {
    const normalized = query.trim().toLowerCase();
    let visibleCount = 0;
    gameCards.forEach((card) => {
      const haystack = `${card.textContent} ${card.dataset.search || ""}`.toLowerCase();
      const match = !normalized || haystack.includes(normalized);
      card.hidden = !match;
      if (match) visibleCount += 1;
    });
    if (searchEmpty) searchEmpty.hidden = visibleCount !== 0;
  }

  searchInput?.addEventListener("input", () => filterGames(searchInput.value));
  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    filterGames(searchInput?.value || "");
    document.getElementById("more-games")?.scrollIntoView({ behavior: "smooth" });
  });

  const year = document.getElementById("currentYear");
  if (year) year.textContent = String(new Date().getFullYear());
})();
