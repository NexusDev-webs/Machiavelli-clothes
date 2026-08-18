/**
 * PAGE LOADER — injects a full-screen loader overlay at the very start
 * of <body>, shown for a minimum of 3 seconds on every page load (so
 * there's always a beat to absorb any hiccup while things settle),
 * and stays up longer only if the page itself is still loading.
 */
(function () {
  const MIN_DISPLAY_MS = 3000;
  const startTime = performance.now();

  const TSHIRT_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 3 L4 6 L2 9 L5 11 L7 9.5 L7 21 L17 21 L17 9.5 L19 11 L22 9 L20 6 L16 3 C16 4.7 14.2 6 12 6 C9.8 6 8 4.7 8 3 Z"/>
    </svg>`;

  function buildLoader() {
    const loader = document.createElement('div');
    loader.id = 'pageLoader';
    loader.innerHTML = `
      <div class="loader">
        <div class="loader-tshirt">${TSHIRT_SVG}</div>
      </div>
      <div class="loader-label">
        ${TSHIRT_SVG}
        <span>Loading<span class="loader-dots"><span>.</span><span>.</span><span>.</span></span></span>
      </div>
    `;
    document.body.insertBefore(loader, document.body.firstChild);
    return loader;
  }

  const loader = buildLoader();
  let pageReady = false;
  let hidden = false;

  function reveal() {
    if (hidden) return;
    hidden = true;
    loader.classList.add('loader-hidden');
    setTimeout(() => loader.remove(), 500);
  }

  function attemptHide() {
    if (!pageReady) return;
    const elapsed = performance.now() - startTime;
    const remaining = MIN_DISPLAY_MS - elapsed;
    if (remaining > 0) {
      setTimeout(reveal, remaining);
    } else {
      reveal();
    }
  }

  function markReady() {
    pageReady = true;
    attemptHide();
  }

  // Page is "ready" once fully loaded (incl. images) — but the loader
  // still won't disappear before the 3s minimum thanks to attemptHide().
  if (document.readyState === 'complete') {
    markReady();
  } else {
    window.addEventListener('load', markReady);
  }

  // Safety net: never keep a visitor stuck on the loader, even if
  // something never fires the load event.
  setTimeout(() => {
    pageReady = true;
    reveal();
  }, 8000);
})();
