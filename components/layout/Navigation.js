'use strict';

// components/layout/Navigation.js — Презентаційний компонент
// Відповідальність: рендер навігаційного меню
// Приймає: { links: [{label, route}], activePage }

const NAV_LINKS = [
  { label: 'Головна',  route: 'home'     },
  { label: 'Про нас',  route: 'about'    },
  { label: 'Відгуки',  route: 'reviews'  },
  { label: 'Контакти', route: 'contact'  },
];

/**
 * Рендер списку навігаційних посилань.
 * @param {{ activePage: string }} props
 */
function renderNavigation({ activePage = 'home' } = {}) {
  const items = NAV_LINKS.map(({ label, route }) => {
    const isActive = route === activePage;
    return `
      <li>
        <a
          href="/${route === 'home' ? '' : route}"
          class="nav-btn${isActive ? ' active' : ''}"
          data-route="${route}"
          aria-current="${isActive ? 'page' : 'false'}"
        >${label}</a>
      </li>
    `;
  }).join('');

  return `<ul class="nav-list">${items}</ul>`;
}

/**
 * Встановити активний пункт меню без перерендеру.
 * @param {string} pageName
 */
function setActiveNav(pageName) {
  document.querySelectorAll('[data-route]').forEach(link => {
    const isActive = link.dataset.route === pageName;
    link.classList.toggle('active', isActive);
    if (link.hasAttribute('aria-current')) {
      link.setAttribute('aria-current', isActive ? 'page' : 'false');
    }
  });
}

export { renderNavigation, setActiveNav, NAV_LINKS };
