'use strict';

// pages/AboutPage.js — Презентаційний компонент (без логіки)
// Відповідальність: статичний контент сторінки "Про нас"
// Повторне використання: renderCard як базовий шаблон блоків

import { renderCard } from '../components/ui/Card.js';

const ABOUT_ITEMS = [
  { icon: '🏪', title: 'Наша місія',  text: 'Надавати доступ до найкращих товарів за чесними цінами.' },
  { icon: '🚚', title: 'Доставка',    text: 'Доставляємо по всій Україні протягом 1–3 робочих днів.' },
  { icon: '🔒', title: 'Гарантія',    text: '14 днів на повернення без зайвих запитань.' },
  { icon: '💬', title: 'Підтримка',   text: 'Наша команда доступна 7 днів на тиждень.' },
];

function renderAboutPage() {
  // renderCard повторно використовується для кожного блоку
  const cardsHtml = ABOUT_ITEMS.map(({ icon, title, text }) =>
    renderCard({
      classes: 'about-card',
      content: `
        <div class="about-icon" aria-hidden="true">${icon}</div>
        <h3>${title}</h3>
        <p>${text}</p>
      `,
    })
  ).join('');

  return `
    <div id="pageAbout">

      <section class="hero hero--dark">
        <div class="hero-content">
          <p class="hero-label">Хто ми</p>
          <h1 class="hero-title">Про наш магазин</h1>
          <p class="hero-sub">Ми — команда, яка вірить у якісні товари та чесний сервіс</p>
        </div>
      </section>

      <section class="about-section">
        <div class="container">
          <div class="about-grid">${cardsHtml}</div>
          <div class="about-cta">
            <p>Маєте питання?</p>
            <a href="/contact" class="btn btn-hero" data-route="contact">Зв'язатися з нами →</a>
          </div>
        </div>
      </section>

    </div>
  `;
}

// Сторінка "Про нас" не має інтерактивності — initAboutPage не потрібен
function initAboutPage() {}

export { renderAboutPage, initAboutPage };
