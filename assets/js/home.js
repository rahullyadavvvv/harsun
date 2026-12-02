/* =========================================================
   THE HARSUN THEORY — homepage sections & motion
   Runs synchronously (before main.js boot) so sliders/reveals see the cards.
   ========================================================= */
(function renderHome() {
  const byId = (id) => document.getElementById(id);

  byId("newArrivals").innerHTML = PRODUCTS.filter((p) => p.isNew || p.featured).map(cardHTML).join("");
  byId("auraSlider").innerHTML = PRODUCTS.filter((p) => p.aura).map(cardHTML).join("");
  byId("compGrid").innerHTML = PRODUCTS.filter((p) => p.featured).slice(0, 4).map(cardHTML).join("");

  /* ---- Men's tabs ---- */
  const grid = byId("menGrid");
  const showCat = (cat) => {
    const list = PRODUCTS.filter((p) => p.cat === cat);
    const fill = PRODUCTS.filter((p) => p.gender === "men" && p.cat !== cat);
    grid.innerHTML = [...list, ...fill].slice(0, 4).map(cardHTML).join("");
  };
  showCat("compression");
  byId("menTabs").addEventListener("click", (e) => {
    const t = e.target.closest(".tab"); if (!t) return;
    document.querySelectorAll("#menTabs .tab").forEach((b) => b.classList.toggle("active", b === t));
    showCat(t.dataset.cat);
  });

  /* ---- Reviews ---- */
  byId("reviewSlider").innerHTML = REVIEWS.map((r) => `
    <div class="review">
      <div class="review__top"><span class="stars">★★★★★</span><span class="ok">✓</span> VERIFIED BUYER<span class="review__q">”</span></div>
      <p>“${r.text}”</p>
      <div class="review__prod">on ${r.product}</div>
      <div class="review__user"><i>${r.initials}</i>${r.name}</div>
    </div>`).join("");

  /* ---- UGC marquee ---- */
  const ugc = (arr) => [...arr, ...arr].map((id, i) => `<div class="ugc" data-likes="${(1.2 + (i % 7) * 0.7).toFixed(1)}K"><img src="${IMG(id, 400, 400)}" alt="" loading="lazy"></div>`).join("");
  byId("ugc1").innerHTML = ugc(UGC.slice(0, 6));
  byId("ugc2").innerHTML = ugc(UGC.slice(6));

  /* ---- Reels ---- */
  const track = document.querySelector("#reels .reels__track");
  track.innerHTML = REELS.map((r, i) => {
    const p = getProduct(r.pid);
    return `<div class="reel" data-i="${i}">
      <div class="reel__media"><img src="${IMG(r.img, 500, 890)}" alt="" loading="lazy"></div>
      <div class="reel__quote">“${r.quote}”</div>
      <span class="reel__mute">${ICON.mute}</span>
      <span class="reel__play">${ICON.play}</span>
      <a class="reel__prod" href="product.html?id=${p.id}"><img src="${IMG(p.imgs[0], 100, 120)}" alt=""><span><b>${p.name}</b><small>${fmt(p.price)}</small></span></a>
    </div>`;
  }).join("");
  byId("reelDots").innerHTML = REELS.map((_, i) => `<button aria-label="Reel ${i + 1}"></button>`).join("");
})();

/* ================= Interactions & motion ================= */
document.addEventListener("DOMContentLoaded", () => {
  /* ---- Hero slider + mouse glow ---- */
  const hero = document.getElementById("hero");
  const slides = [...hero.querySelectorAll(".hero__slide")], dots = [...hero.querySelectorAll(".hero__dots button")];
  let cur = 0, timer;
  const go = (i) => {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle("active", k === cur));
    dots.forEach((d, k) => { d.classList.remove("active"); if (k === cur) { void d.offsetWidth; d.classList.add("active"); } });
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), 6000);
  };
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  document.addEventListener("fx:ready", () => go(0), { once: true });
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    hero.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  });
  // swipe on touch
  let sx = null;
  hero.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  hero.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); sx = null; });

  /* ---- Category accordion ---- */
  const cats = [...document.querySelectorAll("#cats .cat")];
  const setCat = (c) => cats.forEach((x) => x.classList.toggle("active", x === c));
  cats.forEach((c) => {
    c.addEventListener("mouseenter", () => matchMedia("(hover: hover)").matches && setCat(c));
    c.addEventListener("click", (e) => { if (!c.classList.contains("active")) { e.preventDefault(); setCat(c); } });
  });

  /* ---- Reels carousel ---- */
  const reels = [...document.querySelectorAll(".reel")], rdots = [...document.querySelectorAll("#reelDots button")];
  let rc = 2, rtimer;
  const layoutReels = () => {
    const n = reels.length, w = reels[0].offsetWidth, gap = w * 1.02;
    reels.forEach((el, i) => {
      let off = i - rc;
      if (off > n / 2) off -= n; if (off < -n / 2) off += n;
      const abs = Math.abs(off);
      el.classList.toggle("center", off === 0);
      el.style.transform = `translateX(${off * gap}px) scale(${off === 0 ? 1 : 0.84})`;
      el.style.opacity = abs > 2 ? 0 : abs === 2 ? 0.45 : 1;
      el.style.filter = off === 0 ? "none" : "brightness(.55)";
      el.style.zIndex = 10 - abs;
      el.style.pointerEvents = abs > 2 ? "none" : "";
    });
    rdots.forEach((d, i) => d.classList.toggle("active", i === rc));
  };
  const goReel = (i) => { rc = (i + reels.length) % reels.length; layoutReels(); clearInterval(rtimer); rtimer = setInterval(() => goReel(rc + 1), 3800); };
  reels.forEach((el, i) => el.addEventListener("click", (e) => { if (i !== rc) { e.preventDefault(); goReel(i); } }));
  rdots.forEach((d, i) => d.addEventListener("click", () => goReel(i)));
  document.querySelector(".reels__nav.prev").addEventListener("click", () => goReel(rc - 1));
  document.querySelector(".reels__nav.next").addEventListener("click", () => goReel(rc + 1));
  addEventListener("resize", layoutReels);
  goReel(rc);
  let rsx = null; const rbox = document.getElementById("reels");
  rbox.addEventListener("touchstart", (e) => (rsx = e.touches[0].clientX), { passive: true });
  rbox.addEventListener("touchend", (e) => { if (rsx === null) return; const dx = e.changedTouches[0].clientX - rsx; if (Math.abs(dx) > 40) goReel(rc + (dx < 0 ? 1 : -1)); rsx = null; });

  /* ---- Count-up numbers ---- */
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.countup, t0 = performance.now();
    const tick = (t) => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); io.unobserve(el);
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-countup]").forEach((el) => io.observe(el));

  /* ---- GSAP scroll choreography ---- */
  if (!window.gsap || !window.ScrollTrigger || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelector(".manifesto__l1").style.setProperty("--strike", 1);
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // FIND YOUR FIT — grows & darkens as you scroll in
  gsap.fromTo("#fitTitle", { scale: 0.7, opacity: 0.15, letterSpacing: "0.12em" },
    { scale: 1, opacity: 1, letterSpacing: "-0.02em", ease: "none", scrollTrigger: { trigger: "#fitTitle", start: "top 95%", end: "top 45%", scrub: 1 } });
  gsap.from("#cats .cat", { yPercent: 25, opacity: 0, stagger: 0.08, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: "#cats", start: "top 85%" } });

  // Manifesto — fill, strike-through, then "MADE FOR YOU." punches in
  const mtl = gsap.timeline({ scrollTrigger: { trigger: "#manifesto", start: "top 75%", end: "center 45%", scrub: 1 } });
  mtl.to(".manifesto__l1 .fill", { clipPath: "inset(0 0% 0 0)", ease: "none" })
     .to(".manifesto__l1", { "--strike": 1, ease: "none" }, ">-0.1")
     .from("#madeForYou", { yPercent: 60, opacity: 0, scale: 0.9, ease: "power2.out" }, "<");

  // Origin title — lines slide up
  gsap.from("#originTitle .line > span", { yPercent: 110, duration: 1.2, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: "#originTitle", start: "top 85%" } });

  // Parallax banners
  document.querySelectorAll("[data-parallax]").forEach((img) => {
    gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Compression image clip reveal
  gsap.from(".compress__media", { clipPath: "inset(0 100% 0 0)", duration: 1.4, ease: "power4.inOut", scrollTrigger: { trigger: ".compress", start: "top 80%" } });

  // Big footer wordmark rises
  gsap.from(".footer__big span", { yPercent: 100, stagger: 0.05, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".footer__big", start: "top 95%" } });
});
