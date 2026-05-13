'use strict';

// components/layout/Header.js — Презентаційний компонент
// Відповідальність: рендер шапки сайту
// Отримує: { cartCount, onSearch, onSearchClear, onCartClick }
// Не знає про стан — лише відображає те, що отримує

function renderHeader({ cartCount = 0 } = {}) {
  return `
    <header class="site-header">
      <div class="container header-inner">

        <div class="header-left">
          <a href="/" class="logo" data-route="home">Store</a>
          <nav aria-label="Основна навігація" id="mainNav"></nav>
        </div>

        <div class="header-right">
          <form class="search-form" id="searchForm" role="search">
            <input
              type="search"
              placeholder="Пошук товарів..."
              class="search-input"
              id="searchInput"
              aria-label="Пошук"
            />
            <button type="submit" class="search-btn" aria-label="Знайти">🔍</button>
          </form>
          <a href="#" class="profile-btn" aria-label="Профіль">👤</a>
          <a href="#" class="cart-btn" id="cartBtn" aria-label="Кошик">
            🛒 <span class="cart-count" id="cartCount">${cartCount}</span>
          </a>
        </div>

      </div>
    </header>
  `;
}

// Оновити лічильник кошика без повного перерендеру.

function updateCartCount(count) {
  const el = document.getElementById('cartCount');
  if (!el) return;
  el.textContent = count;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
}

export { renderHeader, updateCartCount };
