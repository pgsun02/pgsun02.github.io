(() => {
  "use strict";

  const config = window.homepageConfig;
  if (!config) return;

  // Do not count file:// previews or localhost visits as production traffic.
  if (window.location.hostname === config.productionHostname) {
    const counter = document.createElement("script");
    counter.src = "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js";
    counter.async = true;
    document.head.appendChild(counter);
  }

  const settings = config.giscus;
  const container = document.querySelector(".giscus");
  const status = document.getElementById("guestbook-status");
  const fallback = document.getElementById("guestbook-fallback");
  if (!settings?.repo || !settings.repoId || !settings.categoryId || !container) return;

  status.textContent = "Loading reactions and comments…";
  fallback.hidden = false;

  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.async = true;
  script.crossOrigin = "anonymous";
  const attributes = {
    "data-repo": settings.repo,
    "data-repo-id": settings.repoId,
    "data-category": settings.category,
    "data-category-id": settings.categoryId,
    // A stable term shares one guestbook across / and /index.html.
    "data-mapping": "specific",
    "data-term": "Xu Zhu — Homepage Guestbook",
    "data-strict": "1",
    "data-reactions-enabled": "1",
    "data-emit-metadata": "0",
    "data-input-position": "top",
    "data-theme": "light",
    "data-lang": "en"
  };
  for (const [name, value] of Object.entries(attributes)) {
    script.setAttribute(name, value);
  }

  let failed = false;
  let timeout;
  const markReady = () => {
    clearTimeout(timeout);
    if (!failed) status.hidden = true;
  };
  const showError = (message) => {
    failed = true;
    status.hidden = false;
    status.textContent = message;
  };
  window.addEventListener("message", (event) => {
    const frame = container.querySelector("iframe.giscus-frame");
    if (event.origin !== "https://giscus.app" || event.source !== frame?.contentWindow) return;
    const data = event.data?.giscus;
    if (!data || typeof data !== "object") return;
    if (typeof data.error === "string") {
      // Giscus creates a discussion on the first comment/reaction. Until then,
      // "Discussion not found" is an empty guestbook, not a loading failure.
      if (data.error.includes("Discussion not found")) {
        failed = false;
        markReady();
        return;
      }
      clearTimeout(timeout);
      console.warn("[guestbook]", data.error);
      showError("The guestbook reported an error. Please refresh the page or visit GitHub below.");
      return;
    }
    if (typeof data.resizeHeight === "number" && data.resizeHeight > 0) markReady();
  });
  const observer = new MutationObserver(() => {
    const frame = container.querySelector("iframe.giscus-frame");
    if (!frame) return;
    frame.addEventListener("load", markReady, { once: true });
    observer.disconnect();
  });
  observer.observe(container, { childList: true });
  script.addEventListener("error", () => {
    clearTimeout(timeout);
    observer.disconnect();
    showError("The guestbook could not connect to Giscus. Please check your connection or visit GitHub below.");
  });
  timeout = setTimeout(() => {
    // A slow network can still recover: do not latch this as a fatal error.
    status.hidden = false;
    status.textContent = "The guestbook is taking longer than usual to load. You can wait or visit GitHub below.";
  }, 20000);
  container.appendChild(script);
})();
