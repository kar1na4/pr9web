'use strict';

// main.js — Точка входу застосунку
// Відповідальність: монтування компонентів, підключення store
// [OPT-3] Lazy rendering: сторінки about/contact/reviews вставляються в DOM
//         лише при першому переході, а не всі одразу при завантаженні

import { subscribe } from './store/index.js';

import { renderHeader, updateCartCount } from './components/layout/Header.js';
import { renderNavigation }              from './components/layout/Navigation.js';
import { renderFooter }                  from './components/layout/Footer.js';
import { renderToast }                   from './components/ui/Toast.js';

import { renderHomePage,    initHomePage    } from './pages/HomePage.js';
import { renderAboutPage,   initAboutPage   } from './pages/AboutPage.js';
import { renderContactPage, initContactPage } from './pages/ContactPage.js';
import { renderReviewsPage, initReviewsPage } from './pages/ReviewsPage.js';

import { initRouter, registerPageInit } from './services/router.js';
import { initSearchBar }                from './components/features/SearchBar.js';

document.addEventListener('DOMContentLoaded', () => {

  // 1. Layout-компоненти — потрібні одразу на всіх сторінках
  document.getElementById('app-header').innerHTML = renderHeader();
  document.getElementById('main-nav').innerHTML   = renderNavigation({ activePage: 'home' });
  document.getElementById('app-footer').innerHTML = renderFooter();
  document.getElementById('app-toast').innerHTML  = renderToast();

  // 2. [OPT-3] Рендеримо лише домашню сторінку одразу
  //    Решта потрапить у DOM тільки при першому переході
  const pagesContainer = document.getElementById('app-pages');
  pagesContainer.innerHTML = renderHomePage();

  // 3. Реєстрація home — ініціалізується роутером при старті
  registerPageInit('home', initHomePage);

  // [OPT-3] Lazy-реєстрація інших сторінок
  const lazyPages = {
    about:   { render: renderAboutPage,   init: initAboutPage   },
    contact: { render: renderContactPage, init: initContactPage },
    reviews: { render: renderReviewsPage, init: initReviewsPage },
  };

  Object.entries(lazyPages).forEach(([name, page]) => {
    registerPageInit(name, () => {
      // Вставляємо HTML тільки якщо сторінки ще немає в DOM
      if (!document.getElementById('page' + name.charAt(0).toUpperCase() + name.slice(1))) {
        pagesContainer.insertAdjacentHTML('beforeend', page.render());
      }
      page.init();
    });
  });

  // 4. Підписка на зміни стану
  subscribe(state => {
    updateCartCount(state.cartCount);
  });

  // 5. Запуск роутера та пошуку
  initRouter();
  initSearchBar();

});