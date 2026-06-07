'use strict';

// components/features/SearchBar.js — Контейнерний компонент
// Відповідальність: обробка пошукового запиту, фільтрація товарів
// [OPT-4a] Debounce на live-пошук: DOM не перебирається при кожному символі
// [OPT-4b] Кешування DOM-вузлів пошуку замість повторних getElementById

import { setState } from '../../store/index.js';

// [OPT-4a] Утиліта debounce
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function initSearchBar() {
  // [OPT-4b] Кешуємо елементи один раз
  const form     = document.getElementById('searchForm');
  const input    = document.getElementById('searchInput');
  const clearBtn = document.getElementById('searchClearBtn');
  const banner   = document.getElementById('searchBanner');
  const bannerText = document.getElementById('searchBannerText');

  if (!form) return;

  // [OPT-4a] Live-пошук з debounce 300мс — замість виклику при кожному символі
  const debouncedSearch = debounce(query => {
    if (!query) {
      _clearSearch(input, banner, bannerText);
    } else {
      _doSearch(query, banner, bannerText);
      setState({ searchQuery: query });
    }
  }, 300);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const query = input.value.trim();
    setState({ searchQuery: query });
    _doSearch(query, banner, bannerText);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  });

  input.addEventListener('input', () => {
    debouncedSearch(input.value.trim());
  });

  clearBtn?.addEventListener('click', () => _clearSearch(input, banner, bannerText));
}

function _doSearch(query, banner, bannerText) {
  if (!query) { return; }

  const q = query.toLowerCase();
  let count = 0;

  // [OPT-4b] Кешуємо картки на час пошуку
  const cards = document.querySelectorAll('#productsGrid .product-card');
  cards.forEach(card => {
    const name = card.querySelector('.product-name')?.textContent.toLowerCase() ?? '';
    const match = name.includes(q);
    card.classList.toggle('hidden', !match);
    if (match) count++;
  });

  if (banner && bannerText) {
    bannerText.textContent = `Пошук: «${query}» — знайдено ${count} товар(ів)`;
    banner.hidden = false;
  }
}

function _clearSearch(input, banner, bannerText) {
  if (input)  input.value = '';
  if (banner) banner.hidden = true;
  setState({ searchQuery: '' });
  document.querySelectorAll('#productsGrid .product-card')
    .forEach(c => c.classList.remove('hidden'));
}

export { initSearchBar };