'use strict';

// services/api.js — Шар для роботи з API
// Відповідальність: HTTP-запити, обробка помилок
// Не знає нічого про DOM або стан

const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Базовий GET-запит з перевіркою статусу.
 */
async function getJSON(path) {
  const response = await fetch(BASE_URL + path);
  if (!response.ok) {
    throw new Error('Помилка сервера: ' + response.status);
  }
  return response.json();
}

/**
 * Завантажити відгуки з обмеженням кількості.
 * @param {number} limit
 * @returns {Promise<Array>}
 */
async function fetchReviews(limit = 10) {
  return getJSON('/posts?_limit=' + limit);
}

export { fetchReviews };
