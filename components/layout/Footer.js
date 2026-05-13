'use strict';

// components/layout/Footer.js — Презентаційний компонент
// Відповідальність: рендер підвалу сайту
// Не приймає props — статичний UI

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">

        <a href="/" class="logo footer-logo" data-route="home">Store</a>

        <nav aria-label="Підвальна навігація">
          <ul class="footer-links">
            <li><a href="/"        data-route="home">Головна</a></li>
            <li><a href="/about"   data-route="about">Про нас</a></li>
            <li><a href="/reviews" data-route="reviews">Відгуки</a></li>
            <li><a href="/contact" data-route="contact">Контакти</a></li>
            <li><a href="#">Доставка</a></li>
            <li><a href="#">Повернення</a></li>
          </ul>
        </nav>

        <div class="social-links">
          <a href="#" class="social-btn" aria-label="Facebook">f</a>
          <a href="#" class="social-btn" aria-label="LinkedIn">in</a>
          <a href="#" class="social-btn" aria-label="Telegram">✈</a>
        </div>

      </div>
    </footer>
  `;
}

export { renderFooter };
