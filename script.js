/* ==========================================================================
   Café le 57 Lounge — Interactive Menu, Status & Reservation Logic
   ========================================================================== */

const MENU_ITEMS = [
  // Petits-Déjeuners & Brunch
  {
    name: 'Petit-Déjeuner Beldi',
    category: 'petit-dejeuner',
    price: '42 MAD',
    description: 'Msemen chauds, pain traditionnel, miel, huile d’olive, amlou, fromage, œufs au choix, thé à la menthe ou café et jus d’orange frais.',
    tag: 'Best-seller',
  },
  {
    name: 'Petit-Déjeuner Continental',
    category: 'petit-dejeuner',
    price: '36 MAD',
    description: 'Viennoiserie du jour, tartines beurrées, confiture, fromage frais, boisson chaude au choix et jus d’orange pressé.',
    tag: 'Dès 06h30',
  },
  {
    name: 'Formule Brunch du 57',
    category: 'petit-dejeuner',
    price: '65 MAD',
    description: 'Assiette complète salée & sucrée, omelette aux fines herbes, viennoiseries, fruits frais, boisson chaude et jus détox.',
    tag: 'Gourmand',
  },
  {
    name: 'Viennoiseries & Gâteaux Maison',
    category: 'petit-dejeuner',
    price: '12 – 25 MAD',
    description: 'Croissant au beurre, pain au chocolat, crêpes sucrées ou part de gâteau du jour.',
    tag: 'À emporter',
  },

  // Cafés & Boissons
  {
    name: 'Espresso / Café Noir',
    category: 'boissons',
    price: '15 MAD',
    description: 'Grain torréfié avec soin, extraction riche et crema dorée.',
    tag: 'Classique',
  },
  {
    name: 'Cappuccino & Café Crème',
    category: 'boissons',
    price: '20 MAD',
    description: 'Espresso intense nappé d’une mousse de lait onctueuse, servi chaud ou glacé.',
    tag: 'Café',
  },
  {
    name: 'Thé Marocain à la Menthe',
    category: 'boissons',
    price: '16 MAD',
    description: 'Infusion fraîche de thé vert et menthe parfumée, servi au verre ou en théière.',
    tag: 'Tradition',
  },
  {
    name: 'Jus Frais Pressés & Avocat',
    category: 'boissons',
    price: '22 – 32 MAD',
    description: 'Orange pressée, citron-menthe, panaché ou avocat aux fruits secs.',
    tag: 'Frais du jour',
  },
  {
    name: 'Mocktails & Smoothies Lounge',
    category: 'boissons',
    price: '30 – 38 MAD',
    description: 'Mojito vierge menthe-citron vert, fruits rouges glacés ou smoothie mangue-passion.',
    tag: 'Signature',
  },

  // Snacking & Plats
  {
    name: 'Tacos Gratinés du 57',
    category: 'snacking',
    price: '38 – 48 MAD',
    description: 'Poulet mariné, viande hachée ou mixte, sauce fromagère maison et frites croustillantes.',
    tag: 'Sur place / Take-out',
  },
  {
    name: 'Sandwichs & Paninis Grillés',
    category: 'snacking',
    price: '28 – 40 MAD',
    description: 'Pain frais garni au poulet grillé, thon-fromage ou viande hachée, servi avec accompagnement.',
    tag: 'Rapide',
  },
  {
    name: 'Pizzas Maison',
    category: 'snacking',
    price: '45 – 65 MAD',
    description: 'Margherita, Fruits de mer, Poulet BBQ ou 4 Fromages sur pâte fine et croustillante.',
    tag: 'À partager',
  },
  {
    name: 'Salades Fraîches & César',
    category: 'snacking',
    price: '38 – 50 MAD',
    description: 'Salade César au poulet grillé, salade niçoise ou assiette fraîcheur de saison.',
    tag: 'Léger',
  },
  {
    name: 'Plats du Jour & Pâtes',
    category: 'snacking',
    price: '55 – 75 MAD',
    description: 'Pâtes sauce blanche ou bolognaise, émincé de poulet aux champignons et garnitures chaudes.',
    tag: 'Déjeuner & Dîner',
  },

  // Espace Lounge
  {
    name: 'Assiette Gourmande à Partager',
    category: 'lounge',
    price: '65 MAD',
    description: 'Assortiment de bouchées chaudes, dips maison et accompagnements croustillants pour la soirée.',
    tag: 'Espace Lounge',
  },
  {
    name: 'Duo Mocktails Signature',
    category: 'lounge',
    price: '58 MAD',
    description: 'Deux créations glacées au choix : Mojito vierge menthe-citron vert, Fruits rouges ou Mangue-Passion.',
    tag: 'Soirée',
  },
  {
    name: 'Formule Lounge Duo',
    category: 'lounge',
    price: '85 MAD',
    description: '2 boissons chaudes ou mocktails glacés accompagnés de 2 desserts maison au choix.',
    tag: 'Bon plan',
  },
];

// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const menuEmpty = document.getElementById('menu-empty');
const menuSearchInput = document.getElementById('menu-search-input');
const resetMenuFilterBtn = document.getElementById('reset-menu-filter');
const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));

const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

const reservationModal = document.getElementById('reservation-modal');
const closeModalBtn = document.getElementById('close-modal');
const reservationForm = document.getElementById('reservation-form');
const reservationSuccess = document.getElementById('reservation-success');
const reservationSummary = document.getElementById('reservation-summary');
const whatsappConfirmLink = document.getElementById('whatsapp-confirm-link');
const newReservationBtn = document.getElementById('new-reservation-btn');
const formErrorEl = document.getElementById('form-error');
const resDateInput = document.getElementById('res-date');

let activeCategory = 'all';
let searchQuery = '';

/* ==========================================================================
   Menu Rendering & Filtering
   ========================================================================== */
function renderMenu() {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      normalizedQuery === '' ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.tag.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = '';

  if (filtered.length === 0) {
    menuEmpty.hidden = false;
    return;
  }

  menuEmpty.hidden = true;

  const fragment = document.createDocumentFragment();
  filtered.forEach((item) => {
    const article = document.createElement('article');
    article.className = 'menu-item';

    article.innerHTML = `
      <div>
        <div class="menu-item-top">
          <h3 class="menu-item-title">${escapeHtml(item.name)}</h3>
          <span class="menu-item-price">${escapeHtml(item.price)}</span>
        </div>
        <p class="menu-item-desc">${escapeHtml(item.description)}</p>
      </div>
      <div class="menu-item-meta">
        <span class="menu-tag">${escapeHtml(item.tag)}</span>
      </div>
    `;
    fragment.appendChild(article);
  });

  menuGrid.appendChild(fragment);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCategory = btn.dataset.category || 'all';
    tabButtons.forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle('is-active', isSelected);
      b.setAttribute('aria-selected', String(isSelected));
    });
    renderMenu();
  });
});

menuSearchInput?.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

resetMenuFilterBtn?.addEventListener('click', () => {
  activeCategory = 'all';
  searchQuery = '';
  if (menuSearchInput) menuSearchInput.value = '';
  tabButtons.forEach((b) => {
    const isAll = b.dataset.category === 'all';
    b.classList.toggle('is-active', isAll);
    b.setAttribute('aria-selected', String(isAll));
  });
  renderMenu();
});

/* ==========================================================================
   Mobile Navigation Drawer
   ========================================================================== */
function setMobileNav(isOpen) {
  if (!menuToggle || !mobileNav) return;
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileNav.hidden = !isOpen;
}

menuToggle?.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  setMobileNav(!expanded);
});

document.querySelectorAll('[data-close-mobile]').forEach((el) => {
  el.addEventListener('click', () => setMobileNav(false));
});

/* ==========================================================================
   Reservation Modal
   ========================================================================== */
function setDefaultDate() {
  if (!resDateInput) return;
  const today = new Date();
  const iso = today.toISOString().split('T')[0];
  resDateInput.min = iso;
  if (!resDateInput.value) {
    resDateInput.value = iso;
  }
}

function openReservationModal() {
  if (!reservationModal) return;
  setDefaultDate();
  if (typeof reservationModal.showModal === 'function') {
    reservationModal.showModal();
  } else {
    reservationModal.setAttribute('open', '');
  }
}

function closeReservationModal() {
  if (!reservationModal) return;
  if (typeof reservationModal.close === 'function') {
    reservationModal.close();
  } else {
    reservationModal.removeAttribute('open');
  }
}

document.querySelectorAll('[data-open-reservation]').forEach((btn) => {
  btn.addEventListener('click', openReservationModal);
});

closeModalBtn?.addEventListener('click', closeReservationModal);

reservationModal?.addEventListener('click', (e) => {
  if (e.target === reservationModal) {
    closeReservationModal();
  }
});

reservationForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  formErrorEl.hidden = true;

  const formData = new FormData(reservationForm);
  const name = String(formData.get('name') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const date = String(formData.get('date') || '').trim();
  const time = String(formData.get('time') || '').trim();
  const guests = String(formData.get('guests') || '2');
  const space = String(formData.get('space') || 'Espace Lounge');
  const note = String(formData.get('note') || '').trim();

  if (!name || !phone || !date || !time) {
    formErrorEl.textContent = 'Merci de renseigner votre nom, téléphone, date et heure.';
    formErrorEl.hidden = false;
    return;
  }

  const messageLines = [
    'Bonjour Café le 57 Lounge,',
    `Je souhaite réserver une table :`,
    `• Nom : ${name}`,
    `• Téléphone : ${phone}`,
    `• Date : ${date} à ${time}`,
    `• Personnes : ${guests}`,
    `• Espace : ${space}`,
  ];
  if (note) {
    messageLines.push(`• Note : ${note}`);
  }

  const fullMessage = messageLines.join('\n');
  const waUrl = `https://wa.me/212631463236?text=${encodeURIComponent(fullMessage)}`;

  reservationSummary.textContent = fullMessage;
  whatsappConfirmLink.href = waUrl;
  reservationForm.hidden = true;
  reservationSuccess.hidden = false;
});

newReservationBtn?.addEventListener('click', () => {
  reservationSuccess.hidden = true;
  reservationForm.hidden = false;
});

/* ==========================================================================
   Init
   ========================================================================== */
const yearEl = document.getElementById('current-year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

renderMenu();
setDefaultDate();
