// Upsell in de cart drawer (snippets/fn-cart-upsell.liquid).
// Voegt 1 stuk toe via de AJAX Cart API en laat de drawer zichzelf opnieuw renderen,
// net zoals Dawn's product-form dat doet.
(function () {
  if (window.fnCartUpsellReady) return;
  window.fnCartUpsellReady = true;

  document.addEventListener('click', function (event) {
    var button = event.target.closest('[data-fn-upsell-variant]');
    if (!button || button.disabled) return;
    event.preventDefault();

    var drawer = document.querySelector('cart-drawer');
    var sections = drawer && drawer.getSectionsToRender
      ? drawer.getSectionsToRender().map(function (s) { return s.id; })
      : [];

    button.disabled = true;
    button.classList.add('is-loading');

    fetch(window.routes.cart_add_url + '.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        items: [{ id: Number(button.dataset.fnUpsellVariant), quantity: 1 }],
        sections: sections,
        sections_url: window.location.pathname,
      }),
    })
      .then(function (response) { return response.json(); })
      .then(function (state) {
        if (state.status) throw new Error(state.description || state.message);
        if (drawer && state.sections) {
          drawer.renderContents(state);
        } else {
          window.location.href = window.routes.cart_url;
        }
      })
      .catch(function () {
        button.disabled = false;
        button.classList.remove('is-loading');
        button.textContent = 'Niet gelukt';
      });
  });
})();
