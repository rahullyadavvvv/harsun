/* =========================================================
   THE HARSUN THEORY — shared layout, cart, popups, motion
   ========================================================= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

/* ---------- Icons ---------- */
const ICON = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.5-9.2-9C1.3 7.8 3.3 4 7 4c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.7 0 5.7 3.8 4.2 7-2.2 4.5-9.2 9-9.2 9Z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  chevron: '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 4.5 3 3 3-3"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 5-7 7 7 7"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 5 7 7-7 7"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7h18M3 12h18M3 17h12"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m6 14 6-6 6 6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m23 9-6 6M17 9l6 6"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 6h13v10H1zM14 10h4l4 4v2h-8"/><circle cx="5.5" cy="18" r="1.8"/><circle cx="17.5" cy="18" r="1.8"/></svg>',
  ret: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v9h4v-9h3l1-4h-4V8.8c0-.5.3-.8 1-.8Z"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5s-.2-1.7-1-2.4c-.9-1-2-1-2.5-1C16.2 4 12 4 12 4s-4.2 0-7.5.1c-.5.1-1.6.1-2.5 1-.8.7-1 2.4-1 2.4S1 9.4 1 11.3v1.4c0 1.9.2 3.8.2 3.8s.2 1.7 1 2.4c.9 1 2.2.9 2.8 1 2 .2 7 .2 7 .2s4.2 0 7.5-.2c.5-.1 1.6-.1 2.5-1 .8-.7 1-2.4 1-2.4s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8ZM9.7 15V8.4l6.3 3.3L9.7 15Z"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z"/></svg>',
  play_store: '<svg viewBox="0 0 24 24"><path fill="#34A853" d="M3.6 2.2 13.5 12l-9.9 9.8c-.4-.2-.6-.7-.6-1.2V3.4c0-.5.2-.9.6-1.2Z"/><path fill="#FBBC04" d="m16.9 15.4-3.4-3.4 3.4-3.4 3.9 2.2c1.1.6 1.1 1.7 0 2.4l-3.9 2.2Z"/><path fill="#EA4335" d="M16.9 15.4 13.5 12l-9.9 9.8c.4.3 1 .3 1.6 0l11.7-6.4Z"/><path fill="#4285F4" d="M16.9 8.6 5.2 2.2c-.6-.3-1.2-.3-1.6 0l9.9 9.8 3.4-3.4Z"/></svg>',
};

/* Brand emblem: a sun rising over the horizon, with an "H" cut out of the sun.
   Rays draw in, the dotted ring slowly turns, horizon lines echo below. */
let markN = 0;
function logoMark(cls = "") {
  const id = "hsClip" + (++markN);
  const rays = [[14.04, 23.25, 10.58, 21.25], [18.25, 19.04, 16.25, 15.58], [24, 17.5, 24, 13.5], [29.75, 19.04, 31.75, 15.58], [33.96, 23.25, 37.42, 21.25]];
  return `<svg class="mark ${cls}" viewBox="0 0 48 48" aria-hidden="true">
    <defs><clipPath id="${id}"><rect width="48" height="29"/></clipPath></defs>
    <circle class="mark__bg" cx="24" cy="24" r="23"/>
    <circle class="mark__ring" cx="24" cy="24" r="20.2"/>
    <g class="mark__rays">${rays.map((r, i) => `<line style="--i:${i}" x1="${r[0]}" y1="${r[1]}" x2="${r[2]}" y2="${r[3]}"/>`).join("")}</g>
    <g clip-path="url(#${id})"><g class="mark__sun">
      <path class="mark__fg" d="M15 29a9 9 0 0 1 18 0z"/>
      <path class="mark__cut" d="M19.5 22.4h2.4V29h-2.4zM26.1 22.4h2.4V29h-2.4zM21.9 24.9h4.2v2h-4.2z"/>
    </g></g>
    <g class="mark__lines"><line x1="9" y1="29" x2="39" y2="29"/><line x1="15.5" y1="32.8" x2="32.5" y2="32.8"/><line x1="19.5" y1="36.4" x2="28.5" y2="36.4"/></g>
  </svg>`;
}
const wordmarkHTML = () => `<span class="wm"><span class="wm__row"><i class="wm__serif">the</i><span class="wm__rule"></span></span><b class="wm__main">HARSUN</b><span class="wm__row"><span class="wm__rule"></span><i class="wm__serif">theory</i></span></span>`;
const logoHTML = () => `<a href="index.html" class="logo" aria-label="${BRAND.name} home">${logoMark("mark--rise")}${wordmarkHTML()}</a>`;
function injectMarks() { document.querySelectorAll("[data-mark]").forEach((el) => (el.outerHTML = logoMark(el.dataset.mark ? "mark--" + el.dataset.mark : ""))); }

/* ---------- Layout injection ---------- */
function renderChrome() {
  const announceItems = [
    `<span class="pill">WINTER DROP IS LIVE!</span> // AURA WOMEN COLLECTION`,
    `FREE SHIPPING ABOVE ₹${BRAND.freeShipping}`,
    `<span class="pill">NEW</span> PULSE COMPRESSION SERIES`,
    `EASY 7-DAY RETURNS & EXCHANGE`,
  ];
  const strip = announceItems.map((t) => `<div class="marquee__item">${t}</div>`).join("");

  const megaMen = `
    <div class="mega"><div class="mega__inner">
      <div><h6>TOPWEAR</h6><ul>
        <li><a href="shop.html?cat=compression">Compressions</a></li><li><a href="shop.html?cat=tshirt">T-Shirts</a></li>
        <li><a href="shop.html?cat=polo">Polo's</a></li><li><a href="shop.html?cat=tank">Tanks & Stringers</a></li>
        <li><a href="shop.html?cat=oversize">Oversize</a></li></ul></div>
      <div><h6>BOTTOMWEAR</h6><ul>
        <li><a href="shop.html?cat=shorts">Shorts</a></li><li><a href="shop.html?cat=joggers">Joggers</a></li>
        <li><a href="shop.html?cat=joggers">Track Pants</a></li></ul></div>
      <div><h6>MORE</h6><ul>
        <li><a href="shop.html?cat=jacket">Jackets & Hoodies</a></li><li><a href="shop.html?cat=accessories">Accessories</a></li>
        <li><a href="shop.html?sort=new">New Arrivals</a></li><li><a href="shop.html?gender=men">Shop All Men</a></li></ul></div>
      <a class="mega__card" href="shop.html?cat=compression"><img src="${IMG(P.tankHead, 600)}" alt="" loading="lazy"><span>Compression Series</span></a>
      <a class="mega__card" href="shop.html?cat=oversize"><img src="${IMG(P.blackTeeHanger, 600)}" alt="" loading="lazy"><span>Oversize Drop</span></a>
    </div></div>`;
  const megaWomen = `
    <div class="mega"><div class="mega__inner">
      <div><h6>AURA COLLECTION</h6><ul>
        <li><a href="shop.html?gender=women">Crop Tees</a></li><li><a href="shop.html?gender=women">Oversize Tees</a></li>
        <li><a href="shop.html?gender=women">Leggings</a></li><li><a href="shop.html?gender=women">Sports Bras</a></li></ul></div>
      <div><h6>FEATURED</h6><ul>
        <li><a href="shop.html?gender=women&sale=1">On Sale</a></li><li><a href="shop.html?gender=women">Bestsellers</a></li>
        <li><a href="shop.html?cat=accessories">Accessories</a></li></ul></div>
      <div><h6>HELP</h6><ul>
        <li><a href="#" data-open="sizeguide">Size Guide</a></li><li><a href="#">Returns</a></li><li><a href="#">Track Order</a></li></ul></div>
      <a class="mega__card" href="shop.html?gender=women"><img src="${IMG(P.wCrop, 600)}" alt="" loading="lazy"><span>Aura Live Now</span></a>
      <a class="mega__card" href="shop.html?gender=women"><img src="${IMG(P.wMachine, 600)}" alt="" loading="lazy"><span>Leggings</span></a>
    </div></div>`;

  const header = `
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="scroll-progress"></div>
  <div class="announce"><div class="marquee">${strip}${strip}${strip}${strip}</div></div>
  <header class="header">
    <div class="container header__inner">
      <button class="icon-btn burger" data-open="mnav" aria-label="Menu">${ICON.menu}</button>
      ${logoHTML()}
      <nav class="nav">
        <div class="nav__item"><a class="nav__link" href="shop.html?gender=men">Men ${ICON.chevron}</a>${megaMen}</div>
        <div class="nav__item"><a class="nav__link" href="shop.html?gender=women">Women ${ICON.chevron}</a>${megaWomen}</div>
        <div class="nav__item"><a class="nav__link" href="shop.html?cat=compression">Compressions</a></div>
        <div class="nav__item"><a class="nav__link" href="shop.html?cat=accessories">Accessories</a></div>
        <div class="nav__item"><a class="nav__link" href="#">Return/Exchange</a></div>
        <div class="nav__item"><a class="nav__link" href="#">Track Order</a></div>
      </nav>
      <div class="header__icons">
        <button class="icon-btn" data-open="search" aria-label="Search">${ICON.search}</button>
        <button class="icon-btn hide-sm" data-open="wishlist" aria-label="Wishlist">${ICON.heart}<span class="count" data-wish-count>0</span></button>
        <a class="icon-btn hide-sm" href="#" aria-label="Account">${ICON.user}</a>
        <button class="icon-btn" data-open="cart" aria-label="Cart">${ICON.bag}<span class="count" data-cart-count>0</span></button>
      </div>
    </div>
  </header>`;
  document.body.insertAdjacentHTML("afterbegin", header);

  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div>
          ${logoHTML()}
          <p class="footer__tag">Train · Sweat · Repeat<br>Premium activewear engineered in India, for Indian bodies and Indian heat.</p>
          <h6>FOLLOW US</h6>
          <div class="socials">
            <a href="#" aria-label="Instagram">${ICON.ig}</a><a href="#" aria-label="Facebook">${ICON.fb}</a>
            <a href="#" aria-label="LinkedIn">${ICON.in}</a><a href="#" aria-label="YouTube">${ICON.yt}</a>
          </div>
        </div>
        <div class="footer__links"><h6>EXPLORE</h6><ul>
          <li><a href="index.html">Home</a></li><li><a href="shop.html">Shop</a></li><li><a href="#" data-open="search">Search</a></li>
          <li><a href="#">Blogs</a></li><li><a href="#">FAQ</a></li><li><a href="#">Privacy Policy</a></li></ul></div>
        <div class="footer__links"><h6>HELP & SUPPORT</h6><ul>
          <li><a href="#">Contact Us</a></li><li><a href="#">Bulk Orders</a></li><li><a href="#">Our Story</a></li>
          <li><a href="#">Find A Store</a></li><li><a href="#">Returns & Exchanges</a></li></ul></div>
        <div class="newsletter">
          <h6>NEWSLETTER</h6>
          <p>Subscribe to receive updates, access to exclusive deals, and early drops.</p>
          <form data-newsletter><input type="email" placeholder="Enter your email" required aria-label="Email"><button aria-label="Subscribe">→</button></form>
        </div>
        <div>
          <div class="trust-badge"><span class="stars">★★★★★</span><span class="pill">50K+</span></div>
          <h6 style="margin:10px 0 0;color:#fff;font-size:15px;letter-spacing:0">Verified Reviews</h6>
          <p class="footer__about">Built for athletes who show up and push forward. Quality-first gymwear, proudly made in India.</p>
          <p class="footer__about">✉ ${BRAND.email}</p>
          <div class="pay-icons" style="margin-top:18px"><span>UPI</span><span>VISA</span><span>MC</span><span>RuPay</span><span>COD</span></div>
        </div>
      </div>
      <div class="footer__big" aria-hidden="true">${[...BRAND.short].map((c) => `<span>${c}</span>`).join("")}</div>
      <div class="footer__bottom">
        <span>© ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.</span>
        <nav><a href="#">PRIVACY POLICY</a><a href="#">TERMS OF SERVICE</a><a href="#">SHIPPING POLICY</a><a href="#">REFUND POLICY</a><a href="#">RETURNS & EXCHANGES</a></nav>
      </div>
    </div>
  </footer>

  <div class="overlay" data-close></div>

  <aside class="drawer" id="cart" aria-label="Cart">
    <div class="drawer__head"><h4>Your Bag (<span data-cart-count>0</span>)</h4><button class="close-btn" data-close aria-label="Close">${ICON.close}</button></div>
    <div class="ship-bar"><span data-ship-msg></span><div class="ship-bar__track"><i data-ship-fill></i></div></div>
    <div class="drawer__body" data-cart-items></div>
    <div class="drawer__foot" data-cart-foot>
      <div class="coupon-row"><input placeholder="Coupon code" data-coupon-input><button data-coupon-apply>APPLY</button></div>
      <div class="totals" data-totals></div>
      <button class="btn btn-dark btn-block" data-checkout>Checkout Securely →</button>
      <small>🔒 Secure checkout · UPI · Cards · COD available</small>
    </div>
  </aside>

  <aside class="drawer" id="wishlist" aria-label="Wishlist">
    <div class="drawer__head"><h4>Wishlist (<span data-wish-count>0</span>)</h4><button class="close-btn" data-close aria-label="Close">${ICON.close}</button></div>
    <div class="drawer__body" data-wish-items></div>
  </aside>

  <aside class="drawer drawer--left" id="mnav" aria-label="Menu">
    <div class="drawer__head">${logoHTML()}<button class="close-btn" data-close aria-label="Close">${ICON.close}</button></div>
    <div class="mnav__body">
      <div class="mnav__acc"><button>Men <span>+</span></button><ul>
        ${["compression", "tshirt", "polo", "tank", "oversize", "jacket", "shorts", "joggers"].map((c) => `<li><a href="shop.html?cat=${c}">${CATEGORIES[c]}</a></li>`).join("")}
      </ul></div>
      <div class="mnav__acc"><button>Women <span>+</span></button><ul>
        <li><a href="shop.html?gender=women">Aura Collection</a></li><li><a href="shop.html?gender=women&sale=1">On Sale</a></li></ul></div>
      <a href="shop.html?cat=compression">Compressions</a>
      <a href="shop.html?cat=accessories">Accessories</a>
      <a href="#">Return / Exchange</a>
      <a href="#">Track Order</a>
    </div>
  </aside>

  <div class="search" id="search">
    <div class="search__bar">${ICON.search}<input type="search" placeholder="Search compression, joggers, leggings…" data-search-input aria-label="Search"><button class="close-btn" data-close aria-label="Close">${ICON.close}</button></div>
    <div class="search__body">
      <div class="eyebrow">Trending searches</div>
      <div class="search__tags">${["Compression", "Oversize", "Leggings", "Joggers", "Tank", "Bag", "Hoodie"].map((t) => `<button data-search-tag="${t}">${t}</button>`).join("")}</div>
      <div class="search__results" data-search-results></div>
    </div>
  </div>

  <div class="modal" id="quickview"><div class="modal__box"><button class="close-btn" data-close aria-label="Close">${ICON.close}</button><div data-qv></div></div></div>

  <div class="modal promo" id="promo"><div class="modal__box">
    <button class="close-btn" data-close aria-label="Close">${ICON.close}</button>
    <div class="promo__img"><img src="${IMG(P.darkMan, 700)}" alt=""><span>JOIN THE ${BRAND.tribe}</span></div>
    <div class="promo__body">
      <div class="promo__form">
        <div class="eyebrow">Unlock your first-order perk</div>
        <div class="promo__big" style="margin-top:10px">GET <em>10%</em><br>OFF</div>
        <p>Sign up for early access to drops, members-only prices and training tips. No spam, only gains.</p>
        <form data-promo-form><input type="email" placeholder="Your email address" required aria-label="Email"><button class="btn btn-dark btn-block">Unlock My Code</button></form>
        <button class="promo__skip" data-close>No thanks, I'll pay full price</button>
      </div>
      <div class="promo__code">
        <div class="promo__big">YOU'RE<br>IN 🔥</div>
        <p>Welcome to the ${BRAND.tribe}. Tap to copy your code:</p>
        <div class="code" data-copy="TRIBE10">TRIBE10</div>
        <button class="btn btn-dark btn-block" data-close>Start Shopping</button>
      </div>
    </div>
  </div></div>

  <div class="modal sg" id="sizeguide"><div class="modal__box">
    <button class="close-btn" data-close aria-label="Close">${ICON.close}</button>
    <h4>Size Guide</h4><p>Measurements in inches. Between sizes? Size up for a relaxed feel, size down for compression.</p>
    <table><thead><tr><th>Size</th><th>Chest</th><th>Length</th><th>Shoulder</th><th>Waist</th></tr></thead><tbody>
      <tr><td>S</td><td>36</td><td>26</td><td>16.5</td><td>28-30</td></tr>
      <tr><td>M</td><td>38</td><td>27</td><td>17</td><td>30-32</td></tr>
      <tr><td>L</td><td>40</td><td>28</td><td>17.5</td><td>32-34</td></tr>
      <tr><td>XL</td><td>42</td><td>29</td><td>18</td><td>34-36</td></tr>
      <tr><td>XXL</td><td>44</td><td>30</td><td>18.5</td><td>36-38</td></tr>
    </tbody></table>
  </div></div>

  <div class="toasts"></div>
  <button class="to-top" aria-label="Back to top"><svg class="ring" viewBox="0 0 50 50"><circle cx="25" cy="25" r="23" stroke-dasharray="144.5" stroke-dashoffset="144.5"/></svg>${ICON.up}</button>
  <div class="cursor"></div><div class="cursor-dot"></div>`;
  document.body.insertAdjacentHTML("beforeend", footer);
}

/* ---------- Product card ---------- */
function cardHTML(p) {
  const wish = store.get("fx_wish", []).includes(p.id);
  const badgeCls = p.badge === "SALE" ? "sale" : p.badge === "NEW" ? "new" : "";
  const off = p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  return `
  <article class="card" data-id="${p.id}">
    <div class="card__media">
      ${p.badge ? `<span class="card__badge ${badgeCls}">${p.badge}</span>` : ""}
      <button class="card__wish ${wish ? "active" : ""}" data-wish="${p.id}" aria-label="Add to wishlist">${ICON.heart}</button>
      <a href="product.html?id=${p.id}">
        <img class="main" src="${IMG(p.imgs[0], 600, 800)}" alt="${p.name}" loading="lazy" decoding="async" width="600" height="800">
        <img class="alt" src="${IMG(p.imgs[1] || p.imgs[0], 600, 800)}" alt="" loading="lazy" decoding="async" width="600" height="800">
      </a>
      <div class="card__actions">
        <button data-quickadd="${p.id}">Quick Add +</button>
        <button class="qv" data-quickview="${p.id}" aria-label="Quick view">${ICON.eye}</button>
      </div>
    </div>
    <div class="card__info">
      <h3 class="card__name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="card__fit">${p.fit || "&nbsp;"}</div>
      <div class="card__price">${fmt(p.price)} ${p.mrp ? `<s>${fmt(p.mrp)}</s><span class="off">${off}% OFF</span>` : ""}</div>
      ${p.colors ? `<div class="card__swatches">${p.colors.map((c) => `<i style="background:${COLORS[c]}" title="${c}"></i>`).join("")}</div>` : ""}
    </div>
  </article>`;
}

/* ---------- Cart ---------- */
const savedCart = store.get("fx_cart", []);
const Cart = {
  items: Array.isArray(savedCart) ? savedCart.filter((item) =>
    item && typeof item === "object" && getProduct(item.id) &&
    typeof item.key === "string" && Number.isSafeInteger(item.qty) && item.qty > 0) : [],
  coupon: store.get("fx_coupon", null),
  save() { store.set("fx_cart", this.items); store.set("fx_coupon", this.coupon); this.render(); },
  add(id, size = "M", color, qty = 1) {
    const p = getProduct(id); if (!p) return;
    color = color || (p.colors ? p.colors[0] : "");
    const key = `${id}-${size}-${color}`;
    const ex = this.items.find((i) => i.key === key);
    ex ? (ex.qty += qty) : this.items.push({ key, id, size, color, qty });
    this.save();
    toast(`<img src="${IMG(p.imgs[0], 100)}" alt=""><div><b>Added to bag</b><br>${p.name} · ${size}</div>`);
    $$("[data-cart-count]").forEach((el) => { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); });
  },
  setQty(key, q) { const it = this.items.find((i) => i.key === key); if (!it) return; it.qty = q; if (q <= 0) this.items = this.items.filter((i) => i.key !== key); this.save(); },
  subtotal() { return this.items.reduce((s, i) => s + getProduct(i.id).price * i.qty, 0); },
  discount() {
    const sub = this.subtotal();
    if (this.coupon === BRAND.coupon && sub >= BRAND.minOrder) return Math.round(sub * BRAND.discount / 100);
    if (this.coupon === "TRIBE10") return Math.round(sub * 0.1);
    return 0;
  },
  render() {
    const count = this.items.reduce((s, i) => s + i.qty, 0);
    $$("[data-cart-count]").forEach((el) => (el.textContent = count));
    const list = $("[data-cart-items]"), foot = $("[data-cart-foot]");
    if (!list) return;
    const sub = this.subtotal();
    const left = Math.max(0, BRAND.freeShipping - sub);
    $("[data-ship-msg]").innerHTML = left ? `You're <b>${fmt(left)}</b> away from <b>FREE shipping</b>` : `🎉 You've unlocked <b>FREE shipping</b>!`;
    $("[data-ship-fill]").style.width = Math.min(100, (sub / BRAND.freeShipping) * 100) + "%";
    $(".ship-bar").classList.toggle("done", !left);
    if (!this.items.length) {
      list.innerHTML = `<div class="drawer__empty">${ICON.bag}<h5>Your bag is empty</h5><p>Looks like you haven't added anything yet.</p><a href="shop.html" class="btn btn-dark">Start Shopping</a></div>`;
      foot.style.display = "none"; return;
    }
    foot.style.display = "";
    list.innerHTML = this.items.map((i) => {
      const p = getProduct(i.id);
      return `<div class="cart-item">
        <img src="${IMG(p.imgs[0], 200, 260)}" alt="">
        <div><h5>${p.name}</h5><small>Size: ${i.size}${i.color ? ` · ${i.color}` : ""}</small>
          <div class="qty"><button data-q="${i.key}" data-d="-1">−</button><span>${i.qty}</span><button data-q="${i.key}" data-d="1">+</button></div></div>
        <div class="cart-item__right"><b>${fmt(p.price * i.qty)}</b><button class="remove" data-rm="${i.key}">Remove</button></div>
      </div>`;
    }).join("");
    const disc = this.discount(), ship = left ? 79 : 0;
    $("[data-totals]").innerHTML = `
      <div><span>Subtotal</span><span>${fmt(sub)}</span></div>
      ${disc ? `<div class="disc"><span>Discount (${this.coupon})</span><span>− ${fmt(disc)}</span></div>` : ""}
      <div><span>Shipping</span><span>${ship ? fmt(ship) : "FREE"}</span></div>
      <div class="grand"><span>Total</span><span>${fmt(sub - disc + ship)}</span></div>`;
    if (this.coupon) $("[data-coupon-input]").value = this.coupon;
  },
};

/* ---------- Wishlist ---------- */
const Wish = {
  toggle(id) {
    let w = store.get("fx_wish", []);
    const on = !w.includes(id);
    w = on ? [...w, id] : w.filter((x) => x !== id);
    store.set("fx_wish", w);
    $$(`[data-wish="${id}"]`).forEach((b) => b.classList.toggle("active", on));
    const p = getProduct(id);
    toast(on ? `❤ <b>Saved</b>&nbsp;${p.name}` : `Removed from wishlist`);
    this.render();
  },
  render() {
    const w = store.get("fx_wish", []);
    $$("[data-wish-count]").forEach((el) => (el.textContent = w.length));
    const box = $("[data-wish-items]"); if (!box) return;
    box.innerHTML = w.length ? w.map((id) => {
      const p = getProduct(id);
      return `<div class="cart-item"><img src="${IMG(p.imgs[0], 200, 260)}" alt="">
        <div><h5>${p.name}</h5><small>${fmt(p.price)}</small><button class="btn btn-dark" style="padding:9px 14px;font-size:10px" data-quickview="${id}">Select Size</button></div>
        <div class="cart-item__right"><span></span><button class="remove" data-wish="${id}">Remove</button></div></div>`;
    }).join("") : `<div class="drawer__empty">${ICON.heart}<h5>No saved items</h5><p>Tap the heart on any product to save it here.</p></div>`;
  },
};

/* ---------- Toast ---------- */
function toast(html) {
  const t = document.createElement("div");
  t.className = "toast"; t.innerHTML = html;
  $(".toasts").appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 400); }, 2600);
}

/* ---------- Panels (drawers/modals) ---------- */
const UI = {
  open(id) {
    this.closeAll(true);
    const el = document.getElementById(id); if (!el) return;
    el.classList.add("open");
    $(".overlay").classList.add("show");
    document.body.classList.add("no-scroll");
    if (id === "search") setTimeout(() => $("[data-search-input]").focus(), 300);
  },
  closeAll(keepOverlay) {
    $$(".drawer.open, .modal.open, .search.open, .filters.open").forEach((e) => e.classList.remove("open"));
    if (!keepOverlay) { $(".overlay").classList.remove("show"); document.body.classList.remove("no-scroll"); }
  },
};

/* ---------- Quick view / Product detail block ---------- */
function productDetailHTML(p, { full = false } = {}) {
  const off = p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const sizes = p.cat === "accessories" ? ["ONE SIZE"] : ["S", "M", "L", "XL", "XXL"];
  const oos = p.id % 5 === 0 ? "XXL" : null;
  return `
    <div class="pd-cat">${CATEGORIES[p.cat] || ""}</div>
    <h1 class="pd-name">${p.name}</h1>
    <div class="pd-rating"><span class="stars">★★★★★</span> ${p.rating} · ${p.reviews} reviews</div>
    <div class="pd-price">${fmt(p.price)} ${p.mrp ? `<s>${fmt(p.mrp)}</s><span class="off">${off}% OFF</span>` : ""}</div>
    <div class="pd-tax">Inclusive of all taxes · ${p.fit || "Free size"}</div>
    ${p.colors ? `<div class="pd-label"><span>Colour: <span data-color-name>${p.colors[0]}</span></span></div>
      <div class="swatches">${p.colors.map((c, i) => `<button class="swatch ${i ? "" : "on"}" style="background:${COLORS[c]}" data-color="${c}" aria-label="${c}"></button>`).join("")}</div>` : ""}
    <div class="pd-label"><span>Select Size</span><button data-open="sizeguide">Size guide</button></div>
    <div class="sizes">${sizes.map((s) => `<button class="size ${s === oos ? "oos" : ""} ${sizes.length === 1 ? "on" : ""}" data-size="${s}">${s}</button>`).join("")}</div>
    <div class="pd-actions">
      <div class="qty"><button data-pq="-1">−</button><span data-pq-val>1</span><button data-pq="1">+</button></div>
      <button class="btn btn-dark" data-pd-add="${p.id}">Add to Bag</button>
      <button class="wish-big ${store.get("fx_wish", []).includes(p.id) ? "active" : ""}" data-wish="${p.id}" aria-label="Wishlist">${ICON.heart}</button>
    </div>
    <div class="pd-perks"><div>${ICON.truck}Free shipping ₹${BRAND.freeShipping}+</div><div>${ICON.ret}7-day easy returns</div><div>${ICON.shield}COD available</div></div>
    ${full ? "" : `<a class="qv-more" href="product.html?id=${p.id}">View full details →</a>`}`;
}

function openQuickView(id) {
  const p = getProduct(id);
  $("[data-qv]").innerHTML = `
    <div class="qv-grid" data-pd="${p.id}">
      <div class="qv-gallery">
        ${p.imgs.map((im, i) => `<img src="${IMG(im, 900, 1100)}" class="${i ? "" : "on"}" alt="">`).join("")}
        <div class="qv-thumbs">${p.imgs.map((im, i) => `<button class="${i ? "" : "on"}" data-thumb="${i}"><img src="${IMG(im, 120, 150)}" alt=""></button>`).join("")}</div>
      </div>
      <div class="qv-info">${productDetailHTML(p)}</div>
    </div>`;
  UI.open("quickview");
}

/* product-detail interactions (shared by quick view & product page) */
function bindProductDetail() {
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-size],[data-color],[data-pq],[data-pd-add],[data-thumb]");
    if (!t) return;
    const root = t.closest("[data-pd]"); if (!root) return;
    if (t.dataset.size) { $$(".size", root).forEach((b) => b.classList.remove("on")); t.classList.add("on"); }
    if (t.dataset.color) { $$(".swatch", root).forEach((b) => b.classList.remove("on")); t.classList.add("on"); const n = $("[data-color-name]", root); if (n) n.textContent = t.dataset.color; }
    if (t.dataset.pq) { const v = $("[data-pq-val]", root); v.textContent = Math.max(1, +v.textContent + +t.dataset.pq); }
    if (t.dataset.thumb) {
      const i = +t.dataset.thumb;
      $$(".qv-gallery > img", root).forEach((im, k) => im.classList.toggle("on", k === i));
      $$(".qv-thumbs button", root).forEach((b, k) => b.classList.toggle("on", k === i));
    }
    if (t.dataset.pdAdd) {
      const size = $(".size.on", root);
      if (!size) { const s = $(".sizes", root); s.classList.remove("shake"); void s.offsetWidth; s.classList.add("shake"); toast("Please select a size"); return; }
      const color = $(".swatch.on", root)?.dataset.color;
      Cart.add(+t.dataset.pdAdd, size.dataset.size, color, +$("[data-pq-val]", root).textContent);
      if (root.closest("#quickview")) setTimeout(() => UI.open("cart"), 350);
    }
  });
}

/* ---------- Search ---------- */
function bindSearch() {
  const input = $("[data-search-input]"), out = $("[data-search-results]");
  const run = (q) => {
    q = q.trim().toLowerCase();
    const res = q ? PRODUCTS.filter((p) => (p.name + " " + p.cat + " " + (CATEGORIES[p.cat] || "") + " " + (p.fit || "")).toLowerCase().includes(q)) : PRODUCTS.filter((p) => p.isNew || p.featured).slice(0, 5);
    out.innerHTML = res.length ? res.slice(0, 10).map(cardHTML).join("") : `<p class="search__empty">No results for “${q}”. Try “compression” or “leggings”.</p>`;
  };
  input.addEventListener("input", () => run(input.value));
  $$("[data-search-tag]").forEach((b) => b.addEventListener("click", () => { input.value = b.dataset.searchTag; run(input.value); }));
  run("");
}

/* ---------- Sliders ---------- */
function initSliders(scope = document) {
  $$("[data-slider]", scope).forEach((sl) => {
    const track = $(".slider__track", sl), prev = $(".slider__btn.prev", sl), next = $(".slider__btn.next", sl), bar = $(".slider__progress i", sl);
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + parseFloat(getComputedStyle(track).columnGap || 20);
    prev?.addEventListener("click", () => track.scrollBy({ left: -step() }));
    next?.addEventListener("click", () => track.scrollBy({ left: step() }));
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (prev) prev.disabled = track.scrollLeft <= 4;
      if (next) next.disabled = track.scrollLeft >= max - 4;
      if (bar) { const ratio = track.clientWidth / track.scrollWidth; bar.style.width = ratio * 100 + "%"; bar.style.transform = `translateX(${max ? (track.scrollLeft / max) * ((1 / ratio) - 1) * 100 : 0}%)`; }
    };
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    // drag to scroll (desktop)
    let down = false, sx = 0, sl0 = 0, moved = false;
    track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl0 = track.scrollLeft; track.style.scrollSnapType = "none"; track.style.scrollBehavior = "auto"; });
    window.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; track.scrollLeft = sl0 - dx; });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; track.style.scrollSnapType = ""; track.style.scrollBehavior = ""; });
    track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  });
}

/* ---------- Reveal on scroll ---------- */
function splitWords(scope = document) {
  $$("[data-split]", scope).forEach((el) => {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = 1;
    el.classList.add("split-words");
    el.innerHTML = el.innerHTML.split(/(<br\s*\/?>)/).map((part) => part.match(/<br/) ? part :
      part.split(/(\s+)/).map((w) => w.trim() ? `<span class="w"><span>${w}</span></span>` : w).join("")).join("");
    $$(".w > span", el).forEach((s, i) => (s.style.transitionDelay = i * 0.06 + "s"));
  });
}
function initReveal(scope = document) {
  splitWords(scope);
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); }
  }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$("[data-reveal], [data-split], .sec-head, .sec-title", scope).forEach((el) => io.observe(el));
  $$("[data-stagger]", scope).forEach((grp) => [...grp.children].forEach((c, i) => { c.setAttribute("data-reveal", ""); c.style.transitionDelay = i * 0.08 + "s"; io.observe(c); }));
}

/* ---------- Header behaviour, progress, to-top ---------- */
function initScrollUI() {
  const header = $(".header"), prog = $(".scroll-progress"), top = $(".to-top"), ring = $(".to-top circle");
  let last = 0;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    const r = h > 0 ? y / h : 0;
    prog.style.transform = `scaleX(${r})`;
    ring.style.strokeDashoffset = 144.5 * (1 - r);
    header.classList.toggle("scrolled", y > 40);
    header.classList.toggle("hide", y > 500 && y > last && !document.body.classList.contains("no-scroll"));
    top.classList.toggle("show", y > 800);
    last = y;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  top.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Custom cursor & magnetic buttons ---------- */
function initCursor() {
  if (matchMedia("(hover: none)").matches) return;
  const c = $(".cursor"), d = $(".cursor-dot");
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; d.style.transform = `translate(${x}px, ${y}px)`; });
  (function loop() { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; c.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover", (e) => c.classList.toggle("hover", !!e.target.closest("a, button, .cat, .reel, .ugc")));
  $$(".btn").forEach((b) => {
    b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`; });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
}

/* ---------- Global click delegation ---------- */
function bindGlobal() {
  document.addEventListener("click", (e) => {
    const t = e.target;
    const open = t.closest("[data-open]");
    if (open) { e.preventDefault(); UI.open(open.dataset.open); return; }
    if (t.closest("[data-close]") || t.classList.contains("modal")) { UI.closeAll(); return; }
    const qa = t.closest("[data-quickadd]");
    if (qa) { const p = getProduct(qa.dataset.quickadd); p.cat === "accessories" ? Cart.add(p.id, "ONE SIZE") : openQuickView(p.id); return; }
    const qv = t.closest("[data-quickview]");
    if (qv) { openQuickView(qv.dataset.quickview); return; }
    const w = t.closest("[data-wish]");
    if (w) { e.preventDefault(); Wish.toggle(+w.dataset.wish); return; }
    const q = t.closest("[data-q]");
    if (q) { const it = Cart.items.find((i) => i.key === q.dataset.q); Cart.setQty(q.dataset.q, it.qty + +q.dataset.d); return; }
    const rm = t.closest("[data-rm]");
    if (rm) { Cart.setQty(rm.dataset.rm, 0); return; }
    const cp = t.closest("[data-copy]");
    if (cp) { navigator.clipboard?.writeText(cp.dataset.copy).catch(() => {}); toast(`Code <b>${cp.dataset.copy}</b> copied!`); return; }
    if (t.closest("[data-coupon-apply]")) {
      const code = $("[data-coupon-input]").value.trim().toUpperCase();
      if (code === BRAND.coupon && Cart.subtotal() < BRAND.minOrder) { toast(`${BRAND.coupon} works on orders above ₹${BRAND.minOrder.toLocaleString("en-IN")}`); return; }
      if ([BRAND.coupon, "TRIBE10"].includes(code)) { Cart.coupon = code; Cart.save(); toast(`🎉 <b>${code}</b> applied!`); }
      else toast("Invalid coupon code");
      return;
    }
    if (t.closest("[data-checkout]")) { toast("✅ Demo store — checkout integration goes here (Razorpay / Shopify)"); return; }
    const acc = t.closest(".mnav__acc > button, .acc > button");
    if (acc) acc.parentElement.classList.toggle("open");
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") UI.closeAll(); });
  document.addEventListener("submit", (e) => {
    if (e.target.matches("[data-newsletter]")) { e.preventDefault(); e.target.reset(); toast(`🔥 Welcome to the <b>${BRAND.tribe}</b>!`); }
    if (e.target.matches("[data-promo-form]")) { e.preventDefault(); $("#promo").classList.add("success"); try { localStorage.setItem("fx_promo_done", 1); } catch {} }
  });
}

/* ---------- Newsletter popup ---------- */
function initPromo() {
  let seen = false;
  try { seen = sessionStorage.getItem("fx_promo_seen") || localStorage.getItem("fx_promo_done"); } catch {}
  if (seen) return;
  setTimeout(() => {
    if (document.body.classList.contains("no-scroll")) return;
    UI.open("promo");
    try { sessionStorage.setItem("fx_promo_seen", 1); } catch {}
  }, 7000);
}

/* ---------- Preloader ---------- */
function initPreloader() {
  const pre = $(".preloader"); if (!pre) return;
  let shown = false;
  try { shown = sessionStorage.getItem("fx_pre"); } catch {}
  const done = () => { pre.classList.add("done"); document.dispatchEvent(new Event("fx:ready")); setTimeout(() => pre.remove(), 1200); };
  if (shown) { pre.remove(); setTimeout(() => document.dispatchEvent(new Event("fx:ready")), 50); return; }
  try { sessionStorage.setItem("fx_pre", 1); } catch {}
  setTimeout(done, 1700);
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  injectMarks();
  renderChrome();
  Cart.render(); Wish.render();
  bindGlobal(); bindProductDetail(); bindSearch();
  initScrollUI(); initSliders(); initReveal(); initCursor(); initPromo(); initPreloader();
  document.dispatchEvent(new Event("fx:chrome"));
});
