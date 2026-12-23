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

// Add a local image path and a descriptive alt text here when a dish photo is ready.
// Stock photographs are illustrative; they are not photographs of SPOT's portions.
const menuPhotos = {
  'Beef Shawarma': ['assets/shawarma.jpg', 'Shawarma wrapped in paper'],
  'Beef Burrito': ['assets/menu/burrito.jpg', 'A wrapped burrito'],
  'Vegetable Burrito': ['assets/menu/vegetable-burrito.jpg', 'A wrap filled with vegetables'],
  'Fried Rice': ['assets/menu/fried-rice.jpg', 'Fried rice with vegetables in a bowl'],
  'Regular Meatballs': ['assets/menu/meatballs.jpg', 'Fried meatballs served with dipping sauce'],
  'Honey Glazed Meatballs': ['assets/menu/meatballs.jpg', 'Meatballs with sauce, an illustrative serving'],
  'Fried Kebabs with Fries': ['assets/menu/kebabs.jpg', 'Kebabs served on a wooden tray'],
  'Gima with Bread': null,
  'Chapati': ['assets/menu/chapati.jpg', 'Chapati flatbreads in a woven basket'],
  'Rolex': ['assets/menu/rolex.jpg', 'An egg-filled Rolex breakfast wrap in Uganda'],
  'Chips Masala': ['assets/fries.jpg', 'Golden potato fries, an illustrative serving'],
  'Sweet Potato Fries': ['assets/menu/sweet-potato-fries.jpg', 'Sweet potato fries with dipping sauce'],
  'Normal Ertib': null,
  'Special Ertib': null,
  'Pineapple Juice': ['assets/pineapple.jpg', 'Pineapple juice in a glass'],
  'Magnum Juice': null,
  'Mojito': ['assets/menu/mojito.jpg', 'A mojito with fresh lime and mint'],
  'Lemonoid Juice': null,
  'Extra Ketchup': ['assets/menu/ketchup.jpg', 'Tomato ketchup in a ceramic bowl'],
  'Extra Mayonnaise': ['assets/menu/mayonnaise.jpg', 'Mayonnaise in a bowl'],
  'Takeaway Box': ['assets/menu/takeaway.jpg', 'A cardboard takeaway container']
};

function renderItem([name, price, note]) {
  const photo = menuPhotos[name];
  return `<article class="menu-item${photo ? '' : ' menu-item--no-photo'}">
    ${photo ? `<img class="menu-photo" src="${photo[0]}" alt="${photo[1]}" width="720" height="480" loading="lazy" decoding="async">` : '<div class="menu-photo-placeholder"><span>Photo coming soon</span></div>'}
    <div class="menu-item-details"><p class="item-name">${name}${note ? `<span class="item-note">${note}</span>` : ''}</p><span class="price">${price}<small>ETB</small></span></div>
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
