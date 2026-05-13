'use strict';

// components/ui/CardList.js — Презентаційний компонент-список
// Відповідальність: рендер гратки з N карток
// Отримує масив даних і render-функцію через параметри
// Повторне використання: застосовується і для товарів, і для відгуків

import { renderProductCard, renderReviewCard } from './Card.js';

/**
 * Узагальнений список карток.
 * @param {{ items: Array, renderItem: Function, gridClass: string, listId: string }} props
 */
function renderCardList({ items = [], renderItem, gridClass = 'products-grid', listId = '' } = {}) {
  if (!items.length) {
    return `<ul class="${gridClass}" id="${listId}"><li class="empty-state">Нічого не знайдено</li></ul>`;
  }
  const itemsHtml = items.map(renderItem).map(html => `<li>${html}</li>`).join('');
  return `<ul class="${gridClass}" id="${listId}">${itemsHtml}</ul>`;
}

/**
 * Список товарів — спеціалізація CardList.
 */
function renderProductList({ items = [] } = {}) {
  return renderCardList({
    items,
    renderItem: renderProductCard,
    gridClass: 'products-grid',
    listId: 'productsGrid',
  });
}

/**
 * Список відгуків — спеціалізація CardList.
 */
function renderReviewList({ items = [] } = {}) {
  return renderCardList({
    items,
    renderItem: item => renderReviewCard({
      userId: item.userId,
      title:  item.title,
      body:   item.body,
    }),
    gridClass: 'reviews-grid',
    listId: 'reviewsGrid',
  });
}

export { renderCardList, renderProductList, renderReviewList };
