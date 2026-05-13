'use strict';

// store/index.js — Централізований стан (аналог Redux/Vuex)
// Відповідальність: зберігання стану, сповіщення підписників

const state = {
  currentPage: 'home',
  cartCount: 0,
  cartItems: [],
  searchQuery: '',
  activeCategory: null,
  contactForm: {
    name: '',
    email: '',
    message: '',
    sent: false,
  },
};

const listeners = [];

/**
 * Підписатися на зміни стану.
 * @param {Function} fn — Викликається при кожному setState
 */
function subscribe(fn) {
  listeners.push(fn);
}

/**
 * Оновити стан (patch-merge, як Object.assign).
 * contactForm — deep merge.
 */
function setState(patch) {
  if (patch.contactForm) {
    Object.assign(state.contactForm, patch.contactForm);
    delete patch.contactForm;
  }
  Object.assign(state, patch);
  listeners.forEach(fn => fn(state));
}

/**
 * Читати поточний стан.
 */
function getState() {
  return state;
}

export { getState, setState, subscribe };
