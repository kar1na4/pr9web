'use strict';

// components/ui/Card.js — Універсальний презентаційний компонент
// Відповідальність: рендер однієї картки (товар, відгук, категорія)
// Повторне використання: ProductCard, ReviewCard обидва базуються на Card

/**
 * Базовий HTML-контейнер картки.
 * @param {{ content: string, classes?: string, attrs?: string }} props
 */
function renderCard({ content = '', classes = '', attrs = '' } = {}) {
  return `<div class="card ${classes}" ${attrs}>${content}</div>`;
}

/**
 * Картка товару — спеціалізація Card.
 * @param {{ emoji, name, price, category }} props
 */
function renderProductCard({ emoji = '📦', name = '', price = '', category = '' } = {}) {
  const content = `
    <a href="#" class="product-img-wrap" aria-label="${name}">
      <div class="product-img">${emoji}</div>
    </a>
    <div class="product-info">
      <h3 class="product-name">${name}</h3>
      <p class="product-price">${price} ₴</p>
      <button
        class="btn btn-card add-to-cart-btn"
        data-name="${name}"
        data-price="${price.replace(/\s/g, '')}"
        type="button"
      >До кошика</button>
    </div>
  `;
  return renderCard({
    content,
    classes: 'product-card',
    attrs: `data-category="${category}"`,
  });
}

/**
 * Картка відгуку — спеціалізація Card.
 * @param {{ userId, title, body }} props
 */
function renderReviewCard({ userId = 1, title = '', body = '' } = {}) {
  const initials = 'U' + userId;
  const stars = '★'.repeat(Math.min(5, (userId % 3) + 3));
  const content = `
    <div class="review-header">
      <div class="review-avatar" aria-hidden="true">${initials}</div>
      <div>
        <p class="review-author">Користувач #${userId}</p>
        <span class="review-stars" aria-label="${stars.length} зірок">${stars}</span>
      </div>
      <span class="review-id" aria-hidden="true">#${userId}</span>
    </div>
    <h3 class="review-title">${title}</h3>
    <p class="review-body">${body}</p>
  `;
  return renderCard({ content, classes: 'review-card' });
}

export { renderCard, renderProductCard, renderReviewCard };
