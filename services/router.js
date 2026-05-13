'use strict';

// services/router.js — Клієнтський роутер (History API)
// Відповідальність: маршрутизація, показ/приховування сторінок
// Не знає про стейт або компоненти безпосередньо

import { setState, getState } from '../store/index.js';
import { setActiveNav } from '../components/layout/Navigation.js';

const routes = {
  '/':        'home',
  '/about':   'about',
  '/reviews': 'reviews',
  '/contact': 'contact',
};

// Реєстр: назва сторінки → функція ініціалізації
const pageInits = {};

/**
 * Зареєструвати обробник для сторінки (викликається після монтування).
 */
function registerPageInit(pageName, fn) {
  pageInits[pageName] = fn;
}

function navigate(pageName) {
  const path = Object.entries(routes).find(([, p]) => p === pageName)?.[0] ?? '/';
  history.pushState({ page: pageName }, '', path);
  _showPage(pageName);
}

function _showPage(pageName) {
  setState({ currentPage: pageName });

  // Показати лише потрібну сторінку
  document.querySelectorAll('[id^="page"]').forEach(el => {
    el.hidden = el.id !== 'page' + _capitalize(pageName);
  });

  setActiveNav(pageName);
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Ініціалізувати логіку сторінки (якщо зареєстровано)
  pageInits[pageName]?.();
}

function _capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function initRouter() {
  // Делегований обробник кліків по [data-route]
  document.addEventListener('click', e => {
    const link = e.target.closest('[data-route]');
    if (!link) return;
    e.preventDefault();
    navigate(link.dataset.route);
  });

  // Кнопки "назад/вперед"
  window.addEventListener('popstate', e => {
    const pageName = e.state?.page ?? 'home';
    setState({ currentPage: pageName });
    _showPage(pageName);
  });

  // Початкова сторінка
  const startPage = routes[location.pathname] || 'home';
  history.replaceState({ page: startPage }, '', location.pathname);
  _showPage(startPage);
}

export { initRouter, navigate, registerPageInit };
