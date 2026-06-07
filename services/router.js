'use strict';

// services/router.js — Клієнтський роутер (History API)
// Відповідальність: маршрутизація, показ/приховування сторінок
// [OPT-2a] Кешування DOM-елементів сторінок замість querySelectorAll при кожному переході
// [OPT-2b] Ініціалізація сторінки виконується лише один раз

import { setState, getState } from '../store/index.js';
import { setActiveNav }       from '../components/layout/Navigation.js';

const routes = {
  '/':        'home',
  '/about':   'about',
  '/reviews': 'reviews',
  '/contact': 'contact',
};

const pageInits       = {};
const pageCache       = {};          // [OPT-2a] кеш DOM-елементів сторінок
const initializedPages = new Set();  // [OPT-2b] сторінки що вже пройшли init

function registerPageInit(pageName, fn) {
  pageInits[pageName] = fn;
}

// [OPT-2a] Отримати елемент сторінки з кешу або DOM
function _getPageEl(pageName) {
  if (!pageCache[pageName]) {
    pageCache[pageName] = document.getElementById(
      'page' + pageName.charAt(0).toUpperCase() + pageName.slice(1)
    );
  }
  return pageCache[pageName];
}

function navigate(pageName) {
  const path = Object.entries(routes).find(([, p]) => p === pageName)?.[0] ?? '/';
  history.pushState({ page: pageName }, '', path);
  _showPage(pageName);
}

function _showPage(pageName) {
  const prevPage = getState().currentPage;
  setState({ currentPage: pageName });

  // [OPT-2a] Ховаємо тільки попередню сторінку — не всі через querySelectorAll
  if (prevPage && prevPage !== pageName) {
    const prevEl = _getPageEl(prevPage);
    if (prevEl) prevEl.hidden = true;
  }

  const nextEl = _getPageEl(pageName);
  if (nextEl) nextEl.hidden = false;

  setActiveNav(pageName);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // [OPT-2b] Ініціалізуємо логіку сторінки лише один раз
  if (!initializedPages.has(pageName)) {
    pageInits[pageName]?.();
    initializedPages.add(pageName);
  }
}

function initRouter() {
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-route]');
    if (!link) return;
    e.preventDefault();
    navigate(link.dataset.route);
  });

  window.addEventListener('popstate', e => {
    const pageName = e.state?.page ?? 'home';
    setState({ currentPage: pageName });
    _showPage(pageName);
  });

  const startPage = routes[location.pathname] || 'home';
  history.replaceState({ page: startPage }, '', location.pathname);
  _showPage(startPage);
}

export { initRouter, navigate, registerPageInit };