'use strict';

// main.js — Точка входу застосунку
// Відповідальність: монтування компонентів, підключення store
// Не містить бізнес-логіки — лише «провід» між модулями


import { subscribe, getState } from './store/index.js';

//Layout-компоненти
import { renderHeader, updateCartCount } from './components/layout/Header.js';
import { renderNavigation }              from './components/layout/Navigation.js';
import { renderFooter }                  from './components/layout/Footer.js';
import { renderToast }                   from './components/ui/Toast.js';

//Сторінки
import { renderHomePage,     initHomePage     } from './pages/HomePage.js';
import { renderAboutPage,    initAboutPage    } from './pages/AboutPage.js';
import { renderContactPage,  initContactPage  } from './pages/ContactPage.js';
import { renderReviewsPage,  initReviewsPage  } from './pages/ReviewsPage.js';

//Сервіси
import { initRouter, registerPageInit } from './services/router.js';
import { initSearchBar }                from './components/features/SearchBar.js';


document.addEventListener('DOMContentLoaded', () => {

  // 1. Вставити layout-компоненти у DOM
  document.getElementById('app-header').innerHTML = renderHeader();
  document.getElementById('main-nav').innerHTML   = renderNavigation({ activePage: 'home' });
  document.getElementById('app-footer').innerHTML = renderFooter();
  document.getElementById('app-toast').innerHTML  = renderToast();

  // 2. Вставити всі сторінки (приховані через hidden)
  document.getElementById('app-pages').innerHTML =
    renderHomePage() +
    renderAboutPage() +
    renderContactPage() +
    renderReviewsPage();

  // 3. Зареєструвати ініціалізатори сторінок у роутері
  //    Викликаються при переході, не одразу
  registerPageInit('home',     initHomePage);
  registerPageInit('about',    initAboutPage);
  registerPageInit('contact',  initContactPage);
  registerPageInit('reviews',  initReviewsPage);

  // 4. Підписати глобальні UI-елементи на зміни стану
  subscribe(state => {
    updateCartCount(state.cartCount);
  });

  // 5. Ініціалізувати роутер (показує початкову сторінку)
  initRouter();

  // 6. Ініціалізувати пошук (доступний на всіх сторінках)
  initSearchBar();

});
