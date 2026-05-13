'use strict';

// pages/ContactPage.js — Контейнерний компонент
// Відповідальність: логіка контактної форми
// Використовує: services/validation.js, store/index.js

import { setState } from '../store/index.js';
import { validateField, MAX_LENGTH } from '../services/validation.js';

//Рендер

function renderContactPage() {
  return `
    <div id="pageContact">
      <section class="contact contact--page">
        <div class="container">
          <h2 class="section-title">Зв'язатися з нами</h2>
          <div class="contact-wrap">

            <form class="contact-form" id="contactForm" novalidate aria-label="Форма зворотного зв'язку">

              ${_renderField('name',    'text',  "Ім'я",         "Введіть ваше ім'я",  'name')}
              ${_renderField('email',   'email', 'Email',         'example@email.com',  'email')}
              ${_renderTextarea()}

              <button type="submit" class="btn btn-submit" id="submitBtn">Надіслати повідомлення</button>
            </form>

            <div class="form-success" id="formSuccess" hidden role="alert">
              <div class="success-icon" aria-hidden="true">✓</div>
              <h3 class="success-title">Дякуємо!</h3>
              <p class="success-text">Ваше повідомлення успішно надіслано.</p>
              <button class="btn btn-hero" id="resetFormBtn" type="button">Надіслати ще одне</button>
            </div>

          </div>
        </div>
      </section>
    </div>
  `;
}

function _renderField(id, type, label, placeholder, autocomplete) {
  return `
    <div class="form-group">
      <label for="${id}Input" class="form-label">${label} <span class="req" aria-hidden="true">*</span></label>
      <input type="${type}" id="${id}Input" class="form-input"
        placeholder="${placeholder}" autocomplete="${autocomplete}"
        data-field="${id}" aria-required="true" aria-describedby="${id}Error" />
      <span class="form-error" id="${id}Error" role="alert"></span>
    </div>
  `;
}

function _renderTextarea() {
  return `
    <div class="form-group">
      <label for="messageInput" class="form-label">Повідомлення <span class="req" aria-hidden="true">*</span></label>
      <textarea id="messageInput" class="form-input form-textarea"
        placeholder="Ваше повідомлення..." rows="4"
        data-field="message" aria-required="true" aria-describedby="messageError"></textarea>
      <span class="form-hint" id="charCount" aria-live="polite">0 / ${MAX_LENGTH} символів</span>
      <span class="form-error" id="messageError" role="alert"></span>
    </div>
  `;
}

// Логіка

function initContactPage() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Валідація поля при введенні + оновлення стану
  form.addEventListener('input', e => {
    const field = e.target.dataset.field;
    if (!field) return;

    setState({ contactForm: { [field]: e.target.value } });
    _applyValidation(field, e.target.value);

    if (field === 'message') _updateCharCount();
  });

  // Сабміт — перевірити всі поля
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fields = ['name', 'email', 'message'];
    const allValid = fields.every(f => {
      const input = document.getElementById(f + 'Input');
      return _applyValidation(f, input.value);
    });
    if (!allValid) return;

    const btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.textContent = 'Надсилання...';

    setTimeout(() => {
      setState({ contactForm: { sent: true } });
      form.style.display = 'none';
      document.getElementById('formSuccess').hidden = false;
    }, 800);
  });

  // Скидання форми
  document.getElementById('resetFormBtn')?.addEventListener('click', () => {
    form.reset();
    form.style.display = '';
    document.getElementById('formSuccess').hidden = true;
    setState({ contactForm: { name: '', email: '', message: '', sent: false } });
    ['name', 'email', 'message'].forEach(f => {
      document.getElementById(f + 'Input').classList.remove('error', 'valid');
      document.getElementById(f + 'Error').textContent = '';
    });
    document.getElementById('submitBtn').disabled = false;
    document.getElementById('submitBtn').textContent = 'Надіслати повідомлення';
    _updateCharCount();
  });

  _updateCharCount();
}

/**
 * Застосувати результат валідації до DOM.
 * Використовує сервіс validation.js (чиста функція).
 */
function _applyValidation(fieldName, value) {
  const { valid, error } = validateField(fieldName, value);
  const input   = document.getElementById(fieldName + 'Input');
  const errorEl = document.getElementById(fieldName + 'Error');
  input.classList.toggle('error', !valid);
  input.classList.toggle('valid', valid);
  errorEl.textContent = error ?? '';
  return valid;
}

function _updateCharCount() {
  const input = document.getElementById('messageInput');
  if (!input) return;
  const len = input.value.length;
  const el = document.getElementById('charCount');
  el.textContent = `${len} / ${MAX_LENGTH} символів`;
  el.style.color = len > MAX_LENGTH ? 'var(--c-red)' : '#888';
}

export { renderContactPage, initContactPage };
