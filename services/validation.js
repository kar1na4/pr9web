'use strict';

// services/validation.js — Сервіс валідації форм
// Відповідальність: чиста логіка перевірки, без DOM-залежностей

const MAX_LENGTH = 500;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Валідувати одне поле форми.
 * @param {string} fieldName — 'name' | 'email' | 'message'
 * @param {string} value
 * @returns {{ valid: boolean, error: string|null }}
 */
function validateField(fieldName, value) {
  let error = null;

  switch (fieldName) {
    case 'name':
      if (!value.trim())             error = "Ім'я є обов'язковим полем";
      else if (value.trim().length < 2) error = "Ім'я має містити щонайменше 2 символи";
      break;

    case 'email':
      if (!value.trim())                  error = "Email є обов'язковим полем";
      else if (!EMAIL_REGEX.test(value.trim())) error = 'Введіть коректний email (наприклад: user@mail.com)';
      break;

    case 'message':
      if (!value.trim())              error = "Повідомлення є обов'язковим полем";
      else if (value.trim().length < 10) error = 'Повідомлення має містити щонайменше 10 символів';
      else if (value.length > MAX_LENGTH) error = 'Максимальна довжина — ' + MAX_LENGTH + ' символів';
      break;
  }

  return { valid: error === null, error };
}

export { validateField, MAX_LENGTH };
