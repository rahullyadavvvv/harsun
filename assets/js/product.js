/* THE HARSUN THEORY — product detail page */
(function () {
  const p = getProduct(new URLSearchParams(location.search).get("id")) || PRODUCTS[3];
  document.title = `${p.name} — ${BRAND.title}`;
  document.getElementById("crumbs").innerHTML =
    `<a href="index.html">Home</a> / <a href="shop.html?cat=${p.cat}">${CATEGORIES[p.cat]}</a> / <span style="color:#0a0a0a">${p.name}</span>`;

  const gallery = [...p.imgs, ...p.imgs].slice(0, 3);
  document.getElementById("pdp").innerHTML = `
    <div class="pdp__gallery" data-stagger>
      ${gallery.map((im) => `<figure><img src="${IMG(im, 1100, 1300)}" alt="${p.name}"></figure>`).join("")}
    </div>
    <div class="pdp__info" data-pd="${p.id}">
      ${p.badge ? `<span class="card__badge ${p.badge === "SALE" ? "sale" : p.badge === "NEW" ? "new" : ""}" style="position:static;display:inline-block;margin-bottom:12px">${p.badge}</span>` : ""}
      ${productDetailHTML(p, { full: true })}
      <div class="accordion">
        <div class="acc open"><button>Description <span>+</span></button><div class="acc__body"><div>
          The ${p.name} is built for real training in real heat. ${p.fit ? `${p.fit} that` : "Designed to"} moves with you through every rep, wicks sweat fast and keeps its shape wash after wash.
        </div></div></div>
        <div class="acc"><button>Features & Fabric <span>+</span></button><div class="acc__body"><div><ul>
          <li>88% Polyester · 12% Elastane performance knit</li><li>4-way stretch with fast-dry finish</li>
          <li>Flatlock seams to prevent chafing</li><li>Anti-odour treatment</li><li>Reflective logo for low-light runs</li></ul></div></div></div>
        <div class="acc"><button>Shipping & Returns <span>+</span></button><div class="acc__body"><div>
          Free shipping on orders above ₹${BRAND.freeShipping}. Dispatched within 24 hours. 7-day easy exchanges & returns. Cash on delivery available across India.
        </div></div></div>
        <div class="acc"><button>Care <span>+</span></button><div class="acc__body"><div>
          Machine wash cold, inside out. Do not bleach. Tumble dry low or hang dry. Do not iron on print.
        </div></div></div>
      </div>
    </div>`;

  const related = PRODUCTS.filter((x) => x.id !== p.id && (x.cat === p.cat || x.gender === p.gender)).slice(0, 8);
  document.getElementById("related").innerHTML = related.map(cardHTML).join("");

  const sticky = document.getElementById("stickyAtc");
  sticky.innerHTML = `<div class="container"><img src="${IMG(p.imgs[0], 100, 120)}" alt=""><div><b>${p.name}</b><small>${fmt(p.price)}</small></div>
    <button class="btn btn-dark" id="stickyBtn">Add to Bag</button></div>`;

  document.addEventListener("DOMContentLoaded", () => {
    // sticky add-to-cart when main button scrolls out of view
    const mainBtn = document.querySelector(".pdp [data-pd-add]");
    new IntersectionObserver(([en]) => sticky.classList.toggle("show", !en.isIntersecting && en.boundingClientRect.top < 0)).observe(mainBtn);
    document.getElementById("stickyBtn").addEventListener("click", () => { mainBtn.scrollIntoView({ behavior: "smooth", block: "center" }); setTimeout(() => mainBtn.click(), 500); });

    // hover zoom on gallery
    document.querySelectorAll(".pdp__gallery figure").forEach((f) => {
      const img = f.querySelector("img");
      f.addEventListener("mousemove", (e) => { const r = f.getBoundingClientRect(); img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; img.style.transform = "scale(1.8)"; });
      f.addEventListener("mouseleave", () => (img.style.transform = ""));
    });
  });
})();
