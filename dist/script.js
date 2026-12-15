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
function renderMenu(filter = 'all') {
  const categories = menu.filter(category => filter === 'all' || category.id === filter);
  document.querySelector('#menu-content').innerHTML = categories.map(category => `
    <section class="category" aria-labelledby="${category.id}-title">
      <div class="category-heading"><h3 id="${category.id}-title">${category.title}</h3><span>${category.subtitle}</span></div>
      <div class="menu-grid">${category.items.map(([name, price, note]) => `<article class="menu-item"><p class="item-name">${name}${note ? `<span class="item-note">${note}</span>` : ''}</p><span class="price">${price}<small>ETB</small></span></article>`).join('')}</div>
    </section>`).join('');
  document.querySelector('#menu-status').textContent = `${categories.reduce((sum, category) => sum + category.items.length, 0)} menu items shown.`;
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
  renderMenu(button.dataset.filter);
}));
renderMenu();
