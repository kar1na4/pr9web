'use strict';

// pages/HomePage.js — Контейнерний компонент
// Відповідальність: логіка головної сторінки
// [OPT-5] Кешування DOM-елементів у _initCategoryFilter:
//         catLinks та productCards зчитуються один раз, не при кожному кліку

import { getState, setState } from '../store/index.js';
import { showToast }          from '../components/ui/Toast.js';

const PRODUCTS = [
  { emoji: '📱', name: 'Смартфон Galaxy A55', price: '12 999', category: 'Електроніка' },
  { emoji: '💻', name: 'Ноутбук Acer Swift',  price: '28 500', category: 'Електроніка' },
  { emoji: '👕', name: 'Футболка чорна',       price: '599',    category: 'Одяг'        },
  { emoji: '🧸', name: "Іграшка 'Ведмедик'",  price: '850',    category: 'Іграшки'     },
  { emoji: '📚', name: 'Підручник JS',          price: '320',    category: 'Книги'       },
  { emoji: '⚽', name: "М'яч футбольний",      price: '450',    category: 'Спорт'       },
];

const CATEGORIES = [
  { emoji: '👕', label: 'Одяг'        },
  { emoji: '💻', label: 'Електроніка' },
  { emoji: '⚽', label: 'Спорт'       },
  { emoji: '🪴', label: 'Дім та сад'  },
  { emoji: '📚', label: 'Книги'       },
  { emoji: '🧸', label: 'Іграшки'     },
];

function renderHomePage() {
  const categoriesHtml = CATEGORIES.map(({ emoji, label }) => `
    <li class="category-card">
      <a href="#" class="cat-link" data-category="${label}">
        <div class="cat-img">${emoji}</div>
        <span>${label}</span>
      </a>
    </li>
  `).join('');

  const productsHtml = PRODUCTS.map(({ emoji, name, price, category }) => `
    <li class="product-card" data-category="${category}">
      <a href="#" class="product-img-wrap"><div class="product-img">${emoji}</div></a>
      <div class="product-info">
        <h3 class="product-name">${name}</h3>
        <p class="product-price">${price} ₴</p>
        <button class="btn btn-card add-to-cart-btn"
          data-name="${name}" data-price="${price.replace(/\s/g,'')}"
          type="button">До кошика</button>
      </div>
    </li>
  `).join('');

  return `
    <div id="pageHome">
      <section class="hero">
        <div class="hero-content">
          <p class="hero-label">Новинки сезону</p>
          <h1 class="hero-title">Найкращі товари за найкращими цінами</h1>
          <p class="hero-sub">Смартфони, одяг, аксесуари — доставка по всій Україні</p>
          <a href="#products" class="btn btn-hero">Переглянути товари →</a>
        </div>
      </section>
      <section class="categories" id="categories">
        <div class="container">
          <h2 class="section-title">Популярні категорії</h2>
          <ul class="categories-grid">${categoriesHtml}</ul>
        </div>
      </section>
      <section class="products" id="products">
        <div class="container">
          <h2 class="section-title">Рекомендовані товари</h2>
          <ul class="products-grid" id="productsGrid">${productsHtml}</ul>
        </div>
      </section>
    </div>
  `;
}

function initHomePage() {
  _initCart();
  _initCategoryFilter();
}

function _initCart() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.addEventListener('click', e => {
    const btn = e.target.closest('.add-to-cart-btn');
    if (!btn) return;

    const { cartCount } = getState();
    setState({ cartCount: cartCount + 1 });
    showToast('«' + btn.dataset.name + '» додано до кошика');

    btn.textContent = 'Додано ✓';
    btn.classList.add('added');
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'До кошика';
      btn.classList.remove('added');
      btn.disabled = false;
    }, 2000);
  });
}

function _initCategoryFilter() {
  const grid = document.querySelector('.categories-grid');
  if (!grid) return;

  // [OPT-5] Кешуємо списки елементів один раз при ініціалізації
  //         замість querySelectorAll при кожному кліку на категорію
  const catLinks     = [...document.querySelectorAll('.cat-link')];
  const productCards = [...document.querySelectorAll('#productsGrid .product-card')];

  grid.addEventListener('click', e => {
    e.preventDefault();
    const link = e.target.closest('.cat-link');
    if (!link) return;

    const clickedCat = link.dataset.category;
    const { activeCategory } = getState();
    const next = activeCategory === clickedCat ? null : clickedCat;
    setState({ activeCategory: next });

    // Використовуємо кешовані масиви — без зайвих DOM-запитів
    catLinks.forEach(el => {
      el.classList.toggle('active', el.dataset.category === next);
    });
    productCards.forEach(card => {
      card.classList.toggle('hidden', next !== null && card.dataset.category !== next);
    });

    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
}

export { renderHomePage, initHomePage };