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
  const showError = () => {
    failed = true;
    status.hidden = false;
    status.textContent = "The guestbook could not be loaded. Please try again later or visit GitHub below.";
  };
  window.addEventListener("message", (event) => {
    const frame = container.querySelector("iframe.giscus-frame");
    if (event.origin !== "https://giscus.app" || event.source !== frame?.contentWindow) return;
    if (!event.data?.giscus?.error) return;
    clearTimeout(timeout);
    showError();
  });
  const observer = new MutationObserver(() => {
    const frame = container.querySelector("iframe.giscus-frame");
    if (!frame) return;
    frame.addEventListener("load", () => {
      clearTimeout(timeout);
      if (!failed) status.hidden = true;
    }, { once: true });
    observer.disconnect();
  });
  observer.observe(container, { childList: true });
  script.addEventListener("error", () => {
    clearTimeout(timeout);
    observer.disconnect();
    showError();
  });
  timeout = setTimeout(showError, 20000);
  container.appendChild(script);
})();
