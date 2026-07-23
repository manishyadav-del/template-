/**
 * APHRODITE INTIMATES & WELLNESS — CORE APPLICATION LOGIC
 */

// Product Dataset
const PRODUCTS = [
  {
    id: 'aphrodite-wand',
    title: 'Aphrodite Goddess Wand Massager',
    category: 'solo',
    categoryName: 'Solo Pleasure Sculptures',
    price: 149.00,
    oldPrice: 180.00,
    rating: 4.9,
    reviewsCount: 128,
    image: 'assets/wand.png',
    tag: 'Best Seller',
    specs: [
      'Body-Safe Medical-Grade Silicone',
      '100% Waterproof IPX7 Immersion Standard',
      '10 Whisper-Quiet Vibration Frequencies (<35dB)',
      'USB Magnetic Rechargeable (2.5hr battery)'
    ],
    description: 'An ergonomic masterpiece designed for divine self-pleasure. Engineered with velvety medical-grade silicone and weighted rose gold accents.'
  },
  {
    id: 'goddess-elixir',
    title: 'Ethereal Botanical Intimate Elixir',
    category: 'oils',
    categoryName: 'Wellness & Oils',
    price: 48.00,
    oldPrice: 58.00,
    rating: 4.8,
    reviewsCount: 94,
    image: 'assets/oil.png',
    tag: '100% Organic',
    specs: [
      '100% Natural Cold-Pressed Organic Oils',
      'Infused with Bulgarian Damask Rose & Chamomile',
      'Non-comedogenic, pH-balanced for sensitive skin',
      'Silky non-sticky finish with gentle warmth'
    ],
    description: 'Sensual botanical elixir crafted with rare flower oils and jojoba to nourish intimate skin and elevate touch during massage or solitary rituals.'
  },
  {
    id: 'harmony-duet',
    title: 'Harmony Duet Couple’s Ring',
    category: 'couples',
    categoryName: 'Couple’s Harmony',
    price: 125.00,
    oldPrice: 150.00,
    rating: 5.0,
    reviewsCount: 210,
    image: 'assets/ring.png',
    tag: 'Couple Favorite',
    specs: [
      'Dual Motor Ergonomic Contour Fit',
      'Bluetooth App Enabled for Long-Distance Control',
      'Ultra-Soft Seamless Silicone Molding',
      'Discreet Waterproof Travel Case Included'
    ],
    description: 'Designed to bring lovers into rhythm. Features whisper-quiet dual motors that deliver synced vibrations for mutual bliss.'
  },
  {
    id: 'mulberry-silk-set',
    title: 'Mulberry Silk Sensory Blindfold Set',
    category: 'silk',
    categoryName: 'Sensory & Silk',
    price: 65.00,
    oldPrice: 75.00,
    rating: 4.7,
    reviewsCount: 62,
    image: 'assets/silk.png',
    tag: 'New Arrival',
    specs: [
      '100% 22-Momme Pure Mulberry Silk Mask',
      'Soft Padded Velvet Restraints with Metal Hardware',
      'Adjustable Comfort Strap (Zero Pressure on Eyes)',
      'Discreet Satin Travel Pouch Included'
    ],
    description: 'Awaken your senses through touch and anticipation. Includes a plush mulberry silk eye mask and rose-gold trimmed velvet cuffs.'
  },
  {
    id: 'seraphim-curved',
    title: 'Seraphim Curved Dual-Motor Sculptor',
    category: 'solo',
    categoryName: 'Solo Pleasure Sculptures',
    price: 135.00,
    oldPrice: 160.00,
    rating: 4.9,
    reviewsCount: 115,
    image: 'assets/wand.png',
    tag: 'Popular',
    specs: [
      'Targeted Dual Motor Internal & External Stimulation',
      'Ergonomic Curved Silhouette',
      'Medical Silicone & Rose Gold Metal Core',
      'Fast USB-C Charging'
    ],
    description: 'Expertly contoured to reach deep internal pleasure points while delivering gentle clitoral fluttering.'
  },
  {
    id: 'aura-balm',
    title: 'Aura Thermal Massage & Lube Balm',
    category: 'oils',
    categoryName: 'Wellness & Oils',
    price: 42.00,
    oldPrice: 50.00,
    rating: 4.8,
    reviewsCount: 88,
    image: 'assets/oil.png',
    tag: 'Discreet Luxury',
    specs: [
      'Water-soluble organic formula',
      'Subtle warming sensation upon friction',
      'Glycerin & paraben free',
      'Discreet pump bottle design'
    ],
    description: 'Formulated to mimic natural hydration while adding a lingering, seductive warmth.'
  }
];

// Application State
let cart = [];
let wishlist = new Set();
let currentFilter = 'all';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  initAgeModal();
  initHeaderScroll();
  renderProducts();
  initFilterTabs();
  initSort();
  initCartEvents();
  initNewsletterForm();
});

// Age Verification Modal
function initAgeModal() {
  const ageModal = document.getElementById('ageModalOverlay');
  const confirmBtn = document.getElementById('ageConfirmBtn');
  const exitBtn = document.getElementById('ageExitBtn');

  const isVerified = localStorage.getItem('aphrodite_age_verified');

  if (!isVerified) {
    ageModal.classList.remove('hidden');
  } else {
    ageModal.classList.add('hidden');
  }

  confirmBtn?.addEventListener('click', () => {
    localStorage.setItem('aphrodite_age_verified', 'true');
    ageModal.classList.add('hidden');
    showToast('Welcome to Aphrodite Luxury Wellness', 'Check out our curated intimate collections');
  });

  exitBtn?.addEventListener('click', () => {
    alert('You must be 18 or older to view this website.');
    window.location.href = 'https://www.google.com';
  });
}

// Header Scroll Shadow
function initHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Render Products Grid
function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  let filtered = PRODUCTS;
  if (currentFilter !== 'all') {
    filtered = PRODUCTS.filter(p => p.category === currentFilter);
  }

  grid.innerHTML = filtered.map(product => {
    const isWishlisted = wishlist.has(product.id);
    return `
      <div class="product-card">
        ${product.tag ? `<span class="badge badge-gold product-badge-tag">${product.tag}</span>` : ''}
        <button class="product-wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist('${product.id}')" title="Add to Wishlist">
          <svg width="18" height="18" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>

        <div class="product-img-wrap" onclick="openQuickView('${product.id}')">
          <img src="${product.image}" alt="${product.title}" loading="lazy" />
          <div class="quick-view-overlay">
            <button class="btn btn-outline" style="padding: 0.6rem 1.4rem; font-size: 0.8rem;">Quick View</button>
          </div>
        </div>

        <div class="product-info">
          <span class="product-category">${product.categoryName}</span>
          <h3 class="product-title" onclick="openQuickView('${product.id}')" style="cursor:pointer">${product.title}</h3>
          
          <div class="product-rating">
            ${'★'.repeat(Math.floor(product.rating))} <span class="rating-count">(${product.reviewsCount} reviews)</span>
          </div>

          <div class="product-footer">
            <div>
              <span class="product-price">$${product.price.toFixed(2)}</span>
              ${product.oldPrice ? `<span class="product-price-old">$${product.oldPrice.toFixed(2)}</span>` : ''}
            </div>
            <button class="btn btn-primary" onclick="addToCart('${product.id}')" style="padding: 0.6rem 1.2rem; font-size: 0.8rem;">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>
              Add
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Filter Tabs
function initFilterTabs() {
  const tabs = document.querySelectorAll('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      renderProducts();
    });
  });
}

// Sorting logic
function initSort() {
  const sortSelect = document.getElementById('sortSelect');
  if (!sortSelect) return;

  sortSelect.addEventListener('change', (e) => {
    const value = e.target.value;
    if (value === 'price-low') {
      PRODUCTS.sort((a, b) => a.price - b.price);
    } else if (value === 'price-high') {
      PRODUCTS.sort((a, b) => b.price - a.price);
    } else if (value === 'rating') {
      PRODUCTS.sort((a, b) => b.rating - a.rating);
    }
    renderProducts();
  });
}

// Cart Drawer & Logic
function initCartEvents() {
  const cartTrigger = document.getElementById('cartTrigger');
  const cartClose = document.getElementById('cartCloseBtn');
  const overlay = document.getElementById('cartDrawerOverlay');

  cartTrigger?.addEventListener('click', () => overlay.classList.add('open'));
  cartClose?.addEventListener('click', () => overlay.classList.remove('open'));
  
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
}

function addToCart(productId) {
  const item = PRODUCTS.find(p => p.id === productId);
  if (!item) return;

  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartUI();
  showToast('Added to Discreet Cart', item.title);
  
  // Auto open cart drawer
  document.getElementById('cartDrawerOverlay')?.classList.add('open');
}

function updateCartQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(c => c.id !== productId);
  }
  updateCartUI();
}

function updateCartUI() {
  const cartBody = document.getElementById('cartBody');
  const countBadge = document.getElementById('cartCountBadge');
  const subtotalEl = document.getElementById('cartSubtotalAmount');

  const totalItems = cart.reduce((acc, curr) => acc + curr.qty, 0);
  const totalAmount = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);

  if (countBadge) countBadge.innerText = totalItems;
  if (subtotalEl) subtotalEl.innerText = `$${totalAmount.toFixed(2)}`;

  if (!cartBody) return;

  if (cart.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty-state">
        <svg width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
        <p>Your discreet cart is empty.</p>
        <button class="btn btn-outline" onclick="document.getElementById('cartDrawerOverlay').classList.remove('open')" style="margin-top:1rem;">Explore Collection</button>
      </div>
    `;
    return;
  }

  cartBody.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" class="cart-item-img" alt="${item.title}">
      <div class="cart-item-details">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-qty-controls">
          <button class="cart-qty-btn" onclick="updateCartQty('${item.id}', -1)">-</button>
          <span style="font-size:0.9rem;">${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateCartQty('${item.id}', 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const overlay = document.getElementById('quickViewOverlay');
  const modalBox = document.getElementById('quickViewContent');

  modalBox.innerHTML = `
    <button class="btn-icon quickview-close-btn" onclick="closeQuickView()">✕</button>
    <div class="quickview-img-wrap">
      <img src="${product.image}" alt="${product.title}" />
    </div>
    <div class="quickview-details">
      <span class="badge badge-gold" style="align-self:flex-start; margin-bottom:0.8rem;">${product.tag || 'Luxury Edition'}</span>
      <h2 style="font-size:2.2rem; margin-bottom:0.6rem;">${product.title}</h2>
      <div class="product-price" style="font-size:1.8rem; margin-bottom:1rem;">$${product.price.toFixed(2)}</div>
      <p style="color:var(--color-text-dim); font-size:0.95rem; line-height:1.6; margin-bottom:1.2rem;">${product.description}</p>
      
      <div class="quickview-specs">
        <strong style="color:var(--color-rose-gold); font-size:0.85rem; text-transform:uppercase; letter-spacing:0.05em; display:block; margin-bottom:0.6rem;">Key Features & Specifications</strong>
        ${product.specs.map(spec => `
          <div class="quickview-spec-item">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>
            ${spec}
          </div>
        `).join('')}
      </div>

      <div style="margin-top:1.5rem; display:flex; gap:1rem;">
        <button class="btn btn-primary" onclick="addToCart('${product.id}'); closeQuickView();" style="flex-grow:1;">
          Add to Discreet Cart
        </button>
      </div>
    </div>
  `;

  overlay.classList.add('open');
}

function closeQuickView() {
  document.getElementById('quickViewOverlay')?.classList.remove('open');
}

// Wishlist Toggle
function toggleWishlist(productId) {
  if (wishlist.has(productId)) {
    wishlist.delete(productId);
    showToast('Removed from Wishlist', 'Item removed');
  } else {
    wishlist.add(productId);
    showToast('Added to Wishlist', 'Item saved to your private list');
  }
  renderProducts();
}

// Newsletter Form Submit
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Subscribed for Secret Offers', 'Discreet updates sent to your inbox');
    form.reset();
  });
}

// Toast Notifications
function showToast(title, message) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="20" height="20" fill="none" stroke="var(--color-rose-gold)" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
    <div>
      <strong style="font-size:0.9rem; display:block;">${title}</strong>
      <span style="font-size:0.8rem; color:var(--color-text-dim);">${message}</span>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
