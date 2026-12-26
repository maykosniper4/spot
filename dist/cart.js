(() => {
  const support = 'BereketabMihiretab';
  const key = 'spot-cart-v1';
  const products = menu.flatMap(group => group.items.map(([name, price]) =>
    ({ id: itemId(name), name, price, photo: menuPhotos[name]?.[0] })));
  const byId = id => document.getElementById(id);
  const cart = byId('cart');
  const quantities = new Map();
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '{}');
    for (const { id } of products) {
      const qty = stored[id];
      if (Number.isInteger(qty) && qty > 0 && qty <= 99) quantities.set(id, qty);
    }
  } catch { /* Ordering still works when storage is disabled. */ }

  function render(review = false) {
    const lines = products.filter(p => quantities.has(p.id))
      .map(p => ({ ...p, qty: quantities.get(p.id) }));
    const count = lines.reduce((sum, p) => sum + p.qty, 0);
    const total = lines.reduce((sum, p) => sum + p.qty * p.price, 0);
    byId('open-cart').textContent = count ? `Cart (${count}) · ${total} ETB` : 'Cart (0)';
    byId('cart-title').textContent = review ? 'Review order' : 'Your cart';
    byId('cart-summary').hidden = !count;
    byId('review').hidden = review;
    byId('checkout').hidden = !review;
    byId('total').textContent = total + ' ETB';
    byId('cart-lines').innerHTML = lines.map(({ id, name, qty, price, photo }) => `
      <div class="cart-row">
        <img src="${photo}" alt="" width="56" height="56">
        <div><strong>${name}</strong><small>${qty} × ${price} ETB</small>
        ${review ? '' : `<div class="qty">
          <button data-id="${id}" data-step="-1" aria-label="${qty === 1 ? 'Remove' : 'Decrease'} ${name}">−</button>
          ${qty}
          <button data-id="${id}" data-step="1" aria-label="Increase ${name}" ${qty >= 99 ? 'disabled' : ''}>+</button>
        </div>`}</div>
        <strong>${price * qty} ETB</strong>
      </div>`).join('') || '<p>Your cart is empty. Add something from the menu to get started.</p>';
    if (review) {
      const message = ['Hi SPOT! I’d like to order:', '',
        ...lines.map(p => `${p.qty} × ${p.name} — ${p.qty * p.price} ETB`),
        '', `Total: ${total} ETB`, 'Please confirm my order.'].join('\n');
      byId('telegram-order').href = 'https://t.me/' + support + '?text=' + encodeURIComponent(message);
    }
  }

  function change(id, step) {
    const product = products.find(p => p.id === id);
    const qty = (quantities.get(id) || 0) + step;
    if (!product || qty < 0) return;
    if (qty > 99) {
      cart.showModal();
      return;
    }
    if (qty) quantities.set(id, qty);
    else quantities.delete(id);
    try { localStorage.setItem(key, JSON.stringify(Object.fromEntries(quantities))); } catch {}
    render();
    byId('cart-status').textContent = `${product.name}, ${qty} in cart. ${byId('open-cart').textContent}`;
  }

  byId('menu-content').addEventListener('click', event => {
    const add = event.target.closest('[data-add]');
    if (add) change(add.dataset.add, 1);
  });
  byId('cart-lines').addEventListener('click', event => {
    const button = event.target.closest('[data-step]');
    if (!button) return;
    const { id, step } = button.dataset;
    change(id, Number(step));
    const next = cart.querySelector(`[data-id="${id}"][data-step="${step}"]:enabled`);
    (next || cart.querySelector('form button')).focus({ preventScroll: true });
  });
  byId('open-cart').onclick = () => { render(); cart.showModal(); };
  byId('review').onclick = () => { render(true); byId('telegram-order').focus(); };
  byId('edit-cart').onclick = () => { render(); byId('review').focus(); };
  render();
})();
