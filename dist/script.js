function renderItem([name, price, note]) {
  const photo = menuPhotos[name];
  const id = itemId(name);
  return `<article id="${id}" class="menu-item${photo ? '' : ' menu-item--no-photo'}">
    ${photo ? `<img class="menu-photo" src="${photo[0]}" alt="${photo[1]}" width="720" height="480" loading="lazy" decoding="async">` : '<div class="menu-photo-placeholder"><span>Photo coming soon</span></div>'}
    <div class="menu-item-details"><p class="item-name">${name}${note ? `<span class="item-note">${note}</span>` : ''}</p><span class="price">${price}<small>ETB</small></span></div>
    <div class="item-actions">
    <button type="button" class="share-item" aria-label="Share ${name}" aria-haspopup="dialog" data-name="${name}" data-price="${price}">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8 10.5 15 7M8 13.5 15 17"/></svg>Share
    </button>
    <button type="button" class="add-item" data-add="${id}" aria-label="Add ${name} to cart">+ Add</button>
    </div>
  </article>`;
}

function renderMenu(filter = 'all') {
  const categories = menu.filter(category => filter === 'all' || category.id === filter);
  document.querySelector('#menu-content').innerHTML = categories.map(category => `
    <section class="category" aria-labelledby="${category.id}-title">
      <div class="category-heading"><h3 id="${category.id}-title">${category.title}</h3><span>${category.subtitle}</span></div>
      <div class="menu-grid">${category.items.map(renderItem).join('')}</div>
    </section>`).join('');
  document.querySelector('#menu-status').textContent = `${categories.reduce((sum, category) => sum + category.items.length, 0)} menu items shown.`;
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
  renderMenu(button.dataset.filter);
}));
renderMenu();

function setupCopy(button, input) {
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(input.value);
      input.hidden = true;
      button.textContent = 'Copied!';
      timer = setTimeout(() => { button.textContent = 'Copy link'; }, 2200);
    } catch {
      input.hidden = false;
      input.focus();
      input.select();
    }
  });
}

const menuLink = document.querySelector('#menu-link');
const itemLink = document.querySelector('#item-link');
const copyItem = document.querySelector('#copy-item');
setupCopy(document.querySelector('#copy-menu'), menuLink);
setupCopy(copyItem, itemLink);

document.querySelector('#menu-content').addEventListener('click', event => {
  const button = event.target.closest('.share-item');
  if (!button) return;
  const { name, price } = button.dataset;
  const url = new URL(sharePath(name), menuLink.value);
  const message = `${name} · ${price} ETB at SPOT Fast Food`;
  document.querySelector('#share-title').textContent = name + ' · ' + price + ' ETB';
  document.querySelector('#share-photo').src = menuPhotos[name][0];
  document.querySelector('#item-whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(message + ' ' + url.href);
  document.querySelector('#item-telegram').href = 'https://t.me/share/url?' + new URLSearchParams({ url: url.href, text: message });
  itemLink.value = url.href;
  itemLink.hidden = true;
  copyItem.textContent = 'Copy link';
  document.querySelector('#item-share').showModal();
});
