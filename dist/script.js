const menu = [
  { id: 'food', title: 'Food', subtitle: 'The main event', items: [
    ['Beef Shawarma',350],['Beef Burrito',300],['Vegetable Burrito',200],['Fried Rice',250],
    ['Regular Meatballs',300,'With chips or rice'],['Honey Glazed Meatballs',350,'With chips or rice'],
    ['Fried Kebabs with Fries',400],['Gima with Bread',200],['Chapati',50,'Per piece'],
    ['Rolex',150,'Chapati + Eggs'],['Chips Masala',200],['Sweet Potato Fries',150],['Normal Ertib',70],['Special Ertib',100]
  ]},
  { id: 'drinks', title: 'Drinks', subtitle: 'Sip something good', items: [
    ['Pineapple Juice',150],['Magnum Juice',150],['Mojito',350],['Lemonoid Juice',100]
  ]},
  { id: 'extras', title: 'Extras', subtitle: 'A little something extra', items: [
    ['Extra Ketchup',30],['Extra Mayonnaise',30],['Takeaway Box',30]
  ]}
];

const menuPhotos = {
  'Beef Shawarma': ['assets/menu/beef-shawarma.jpg', 'Beef Shawarma'],
  'Beef Burrito': ['assets/menu/beef-burrito.jpg', 'Beef Burrito'],
  'Vegetable Burrito': ['assets/menu/vegetable-burrito.jpg', 'Vegetable Burrito'],
  'Fried Rice': ['assets/menu/fried-rice.jpg', 'Fried Rice'],
  'Regular Meatballs': ['assets/menu/regular-meatballs.jpg', 'Regular Meatballs'],
  'Honey Glazed Meatballs': ['assets/menu/honey-glazed-meatballs.jpg', 'Honey Glazed Meatballs'],
  'Fried Kebabs with Fries': ['assets/menu/fried-kebabs-with-fries.jpg', 'Fried Kebabs with Fries'],
  'Gima with Bread': ['assets/menu/gima-with-bread.jpg', 'Gima with Bread'],
  'Chapati': ['assets/menu/chapati.jpg', 'Chapati'],
  'Rolex': ['assets/menu/rolex.jpg', 'Rolex'],
  'Chips Masala': ['assets/menu/chips-masala.jpg', 'Chips Masala'],
  'Sweet Potato Fries': ['assets/menu/sweet-potato-fries.jpg', 'Sweet potato fries with dipping sauce'],
  'Normal Ertib': ['assets/menu/normal-ertib.jpg', 'Normal Ertib'],
  'Special Ertib': ['assets/menu/special-ertib.jpg', 'Special Ertib'],
  'Pineapple Juice': ['assets/pineapple.jpg', 'Pineapple juice in a glass'],
  'Magnum Juice': ['assets/menu/magnum-juice.jpg', 'Magnum Juice'],
  'Mojito': ['assets/menu/mojito.jpg', 'Mojito'],
  'Lemonoid Juice': ['assets/menu/lemonoid-juice.jpg', 'Lemonoid Juice'],
  'Extra Ketchup': ['assets/menu/ketchup.jpg', 'Tomato ketchup in a ceramic bowl'],
  'Extra Mayonnaise': ['assets/menu/mayonnaise.jpg', 'Mayonnaise in a bowl'],
  'Takeaway Box': ['assets/menu/takeaway.jpg', 'A cardboard takeaway container']
};

function renderItem([name, price, note]) {
  const photo = menuPhotos[name];
  const id = 'item-' + name.toLowerCase().replace(/\s+/g, '-');
  return `<article id="${id}" class="menu-item${photo ? '' : ' menu-item--no-photo'}">
    ${photo ? `<img class="menu-photo" src="${photo[0]}" alt="${photo[1]}" width="720" height="480" loading="lazy" decoding="async">` : '<div class="menu-photo-placeholder"><span>Photo coming soon</span></div>'}
    <div class="menu-item-details"><p class="item-name">${name}${note ? `<span class="item-note">${note}</span>` : ''}</p><span class="price">${price}<small>ETB</small></span></div>
    <button type="button" class="share-item" aria-label="Share ${name}" aria-haspopup="dialog" data-name="${name}" data-price="${price}">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8 10.5 15 7M8 13.5 15 17"/></svg>Share
    </button>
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
  const url = new URL(menuLink.value);
  url.hash = button.closest('article').id;
  const message = `${name} · ${price} ETB at SPOT Fast Food`;
  document.querySelector('#share-title').textContent = name;
  document.querySelector('#item-whatsapp').href = 'https://wa.me/?text=' + encodeURIComponent(message + ' ' + url.href);
  document.querySelector('#item-telegram').href = 'https://t.me/share/url?' + new URLSearchParams({ url: url.href, text: message });
  itemLink.value = url.href;
  itemLink.hidden = true;
  copyItem.textContent = 'Copy link';
  document.querySelector('#item-share').showModal();
});
