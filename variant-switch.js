/**
 * VARIANT SWITCH — handles clicking a color/design swatch on a product
 * card: marks it active, swaps the product image, and updates the
 * displayed product name. Used on the collection page.
 */
document.addEventListener('click', function (e) {
  const sw = e.target.closest('.variant-swatch');
  if (!sw) return;
  const card = sw.closest('.card');
  if (!card) return;

  card.querySelectorAll('.variant-swatch').forEach(s => s.classList.remove('active'));
  sw.classList.add('active');

  const img = card.querySelector('.card-img img');
  const name = card.querySelector('.card-name');
  const productId = card.getAttribute('data-product');
  const variant = sw.getAttribute('data-variant');
  const newSrc = sw.getAttribute('data-image');
  const label = sw.getAttribute('data-label');

  if (img && productId && variant && newSrc) {
    img.setAttribute('src', newSrc);
    img.setAttribute('alt', label || `${productId} variant ${variant}`);
  }
  if (name && label) {
    name.textContent = label;
  }
});
