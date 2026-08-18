/**
 * PRODUCT ZOOM — lightweight lightbox for product images.
 * Click any .card-img img to open it full-screen; click again (or drag)
 * to zoom in on the exact spot clicked; click the backdrop/close/Esc to exit.
 * Fully self-contained: builds its own DOM, no external dependencies.
 */
(function () {
  let lightbox, stage, imgEl, closeBtn, hintEl;
  let isZoomed = false;

  function buildLightbox() {
    lightbox = document.createElement('div');
    lightbox.className = 'zoom-lightbox';
    lightbox.id = 'zoomLightbox';
    lightbox.innerHTML = `
      <div class="zoom-lightbox-stage" id="zoomStage">
        <img class="zoom-lightbox-img" id="zoomImg" src="" alt="" />
        <button type="button" class="zoom-lightbox-close" id="zoomClose" aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="5" y1="5" x2="19" y2="19"></line>
            <line x1="19" y1="5" x2="5" y2="19"></line>
          </svg>
        </button>
        <div class="zoom-lightbox-hint" id="zoomHint">Click to zoom</div>
      </div>
    `;
    document.body.appendChild(lightbox);

    stage = lightbox.querySelector('#zoomStage');
    imgEl = lightbox.querySelector('#zoomImg');
    closeBtn = lightbox.querySelector('#zoomClose');
    hintEl = lightbox.querySelector('#zoomHint');

    closeBtn.addEventListener('click', closeZoom);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeZoom();
    });
    stage.addEventListener('click', (e) => {
      if (e.target === closeBtn || closeBtn.contains(e.target)) return;
      toggleZoomAtPoint(e);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeZoom();
    });
  }

  function toggleZoomAtPoint(e) {
    if (!isZoomed) {
      const rect = stage.getBoundingClientRect();
      const originX = ((e.clientX - rect.left) / rect.width) * 100;
      const originY = ((e.clientY - rect.top) / rect.height) * 100;
      imgEl.style.transformOrigin = `${originX}% ${originY}%`;
      imgEl.style.transform = 'scale(2.2)';
      stage.classList.add('zoomed');
      isZoomed = true;
      if (hintEl) hintEl.textContent = 'Click to zoom out';
    } else {
      imgEl.style.transform = 'scale(1)';
      stage.classList.remove('zoomed');
      isZoomed = false;
      if (hintEl) hintEl.textContent = 'Click to zoom';
    }
  }

  function openZoom(src, alt) {
    if (!lightbox) buildLightbox();
    imgEl.src = src;
    imgEl.alt = alt || '';
    imgEl.style.transform = 'scale(1)';
    stage.classList.remove('zoomed');
    isZoomed = false;
    if (hintEl) hintEl.textContent = 'Click to zoom';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeZoom() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function addZoomHints() {
    document.querySelectorAll('.card-img').forEach((container) => {
      if (container.querySelector('.zoom-hint')) return;
      const hint = document.createElement('div');
      hint.className = 'zoom-hint';
      hint.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="7"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          <line x1="11" y1="8" x2="11" y2="14"></line>
          <line x1="8" y1="11" x2="14" y2="11"></line>
        </svg>
      `;
      container.appendChild(hint);
    });
  }

  function bindProductImageClicks() {
    document.addEventListener('click', (e) => {
      const img = e.target.closest('.card-img img');
      if (!img) return;
      // Don't trigger zoom when clicking an overlapping add-to-cart button
      if (e.target.closest('.add-to-cart') || e.target.closest('.card-img-overlay-btn')) return;
      openZoom(img.currentSrc || img.src, img.alt);
    });
  }

  function init() {
    addZoomHints();
    bindProductImageClicks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
