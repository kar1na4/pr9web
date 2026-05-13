'use strict';

// components/features/SearchBar.js — Контейнерний компонент
// Відповідальність: обробка пошукового запиту, фільтрація товарів
// Отримує state через store, оновлює DOM безпосередньо

import { getState, setState } from '../../store/index.js';

function initSearchBar() {
  const form      = document.getElementById('searchForm');
  const input     = document.getElementById('searchInput');
  const clearBtn  = document.getElementById('searchClearBtn');

  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const query = input.value.trim();
    setState({ searchQuery: query });
    _doSearch(query);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  });

  input.addEventListener('input', () => {
    if (!input.value.trim()) _clearSearch();
  });

  clearBtn?.addEventListener('click', _clearSearch);
}

function _doSearch(query) {
  if (!query) { _clearSearch(); return; }

  const q = query.toLowerCase();
  let count = 0;

  document.querySelectorAll('#productsGrid .product-card').forEach(card => {
    const name = card.querySelector('.product-name')?.textContent.toLowerCase() ?? '';
    const match = name.includes(q);
    card.classList.toggle('hidden', !match);
    if (match) count++;
  });

  const banner = document.getElementById('searchBanner');
  if (banner) {
    document.getElementById('searchBannerText').textContent =
      `Пошук: «${query}» — знайдено ${count} товар(ів)`;
    banner.hidden = false;
  }
}

function _clearSearch() {
  document.getElementById('searchInput').value = '';
  document.getElementById('searchBanner').hidden = true;
  setState({ searchQuery: '' });
  document.querySelectorAll('#productsGrid .product-card').forEach(c => c.classList.remove('hidden'));
}

export { initSearchBar };
