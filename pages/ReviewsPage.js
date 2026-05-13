'use strict';

// pages/ReviewsPage.js — Контейнерний компонент
// Відповідальність: логіка завантаження та відображення відгуків
// Використовує: services/api.js, components/ui/Card.js (renderReviewCard)
// 

import { fetchReviews } from '../services/api.js';
import { renderReviewCard } from '../components/ui/Card.js';

//Рендер

function renderReviewsPage() {
  return `
    <div id="pageReviews">

      <section class="hero hero--dark">
        <div class="hero-content">
          <h1 class="hero-title">Відгуки покупців</h1>
        </div>
      </section>

      <section class="reviews-section">
        <div class="container">

          <div class="reviews-controls">
            <button class="btn btn-hero" id="loadReviewsBtn" type="button">Завантажити відгуки</button>
            <select class="reviews-select" id="reviewsLimit" aria-label="Кількість відгуків">
              <option value="5">5 відгуків</option>
              <option value="10" selected>10 відгуків</option>
              <option value="20">20 відгуків</option>
            </select>
          </div>

          <div class="reviews-loading" id="reviewsLoading" hidden aria-live="polite">
            <div class="reviews-spinner" role="status"></div>
            <p>Завантаження відгуків...</p>
          </div>

          <div class="reviews-error" id="reviewsError" hidden role="alert">
            <span class="reviews-error-icon" aria-hidden="true">⚠️</span>
            <p id="reviewsErrorText">Щось пішло не так.</p>
            <button class="btn btn-hero" id="retryBtn" type="button">Спробувати ще раз</button>
          </div>

          <ul class="reviews-grid" id="reviewsGrid" aria-label="Список відгуків"></ul>

        </div>
      </section>

    </div>
  `;
}

//Логіка

/**
 * Завантажити та відрендерити відгуки.
 * Вся логіка ізольована — не торкається інших сторінок.
 */
async function _loadReviews() {
  const grid    = document.getElementById('reviewsGrid');
  const loading = document.getElementById('reviewsLoading');
  const error   = document.getElementById('reviewsError');
  const limit   = Number(document.getElementById('reviewsLimit').value);

  loading.hidden = false;
  error.hidden   = true;
  grid.innerHTML = '';

  try {
    const reviews = await fetchReviews(limit);
    loading.hidden = true;

    // Повторне використання renderReviewCard для кожного елемента
    grid.innerHTML = reviews.map(r => `
      <li>${renderReviewCard({ userId: r.userId, title: r.title, body: r.body })}</li>
    `).join('');

  } catch (err) {
    loading.hidden = true;
    error.hidden   = false;
    document.getElementById('reviewsErrorText').textContent =
      'Не вдалося завантажити відгуки. ' + err.message;
  }
}

function initReviewsPage() {
  const loadBtn = document.getElementById('loadReviewsBtn');
  const retryBtn = document.getElementById('retryBtn');
  if (loadBtn)  loadBtn.addEventListener('click', _loadReviews);
  if (retryBtn) retryBtn.addEventListener('click', _loadReviews);
}

export { renderReviewsPage, initReviewsPage };
