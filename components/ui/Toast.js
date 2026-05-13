'use strict';

// components/ui/Toast.js — Презентаційний компонент
// Відповідальність: показ повідомлень-сповіщень
// API: showToast(message) — публічна функція

let _timer = null;

/**
 * Показати toast-повідомлення.
 * @param {string} message
 * @param {number} duration — мс
 */
function showToast(message, duration = 2500) {
  const toast = document.getElementById('cartToast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add('show');

  clearTimeout(_timer);
  _timer = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => { toast.hidden = true; }, 300);
  }, duration);
}

/**
 * HTML-розмітка для toast (вставляється в index.html один раз).
 */
function renderToast() {
  return `<div class="toast" id="cartToast" role="status" aria-live="polite" hidden></div>`;
}

export { showToast, renderToast };
