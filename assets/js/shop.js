/* THE HARSUN THEORY — collection page */
(function () {
  const qs = new URLSearchParams(location.search);
  const category = qs.get("cat");
  const requestedGender = qs.get("gender") || "";
  const state = {
    cats: category && Object.prototype.hasOwnProperty.call(CATEGORIES, category) ? [category] : [],
    gender: ["", "men", "women"].includes(requestedGender) ? requestedGender : "",
    max: 3000,
    sale: qs.get("sale") === "1",
    sort: qs.get("sort") || "featured",
  };

  const fCats = document.getElementById("fCats");
  fCats.innerHTML = Object.entries(CATEGORIES).map(([k, v]) =>
    `<label><input type="checkbox" value="${k}" ${state.cats.includes(k) ? "checked" : ""}> ${v} <small style="color:#9a9a9a;margin-left:auto">${PRODUCTS.filter((p) => p.cat === k).length}</small></label>`).join("");
  document.querySelector(`input[name="gender"][value="${state.gender}"]`).checked = true;
  document.getElementById("fSale").checked = state.sale;
  document.getElementById("sort").value = state.sort;

  const titleMap = { men: "SHOP MEN'S", women: "AURA · WOMEN" };
  const title = state.cats.length === 1 ? CATEGORIES[state.cats[0]] : titleMap[state.gender] || "SHOP ALL";
  document.getElementById("pageTitle").textContent = title.toUpperCase();
  document.getElementById("crumb").textContent = title;
  document.title = `${title} — ${BRAND.title}`;

  const grid = document.getElementById("shopGrid");
  function render() {
    let list = PRODUCTS.filter((p) =>
      (!state.cats.length || state.cats.includes(p.cat)) &&
      (!state.gender || p.gender === state.gender) &&
      p.price <= state.max &&
      (!state.sale || p.mrp));
    const s = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, new: (a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) }[state.sort];
    if (s) list = [...list].sort(s);
    document.getElementById("resultCount").textContent = `${list.length} product${list.length === 1 ? "" : "s"}`;
    grid.innerHTML = list.length ? list.map(cardHTML).join("") : `<div class="no-results"><h3 style="font-family:var(--font-head)">No products match</h3><p>Try removing a filter.</p></div>`;
    [...grid.children].forEach((c, i) => (c.style.animationDelay = Math.min(i, 8) * 0.05 + "s"));
  }

  fCats.addEventListener("change", () => { state.cats = [...fCats.querySelectorAll("input:checked")].map((i) => i.value); render(); });
  document.querySelectorAll('input[name="gender"]').forEach((r) => r.addEventListener("change", () => { state.gender = r.value; render(); }));
  const price = document.getElementById("fPrice");
  price.addEventListener("input", () => { state.max = +price.value; document.getElementById("fPriceVal").textContent = "₹" + state.max.toLocaleString("en-IN"); render(); });
  document.getElementById("fSale").addEventListener("change", (e) => { state.sale = e.target.checked; render(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  document.getElementById("fReset").addEventListener("click", () => { location.href = "shop.html"; });
  document.getElementById("fOpen").addEventListener("click", () => {
    document.getElementById("filters").classList.add("open");
    document.querySelector(".overlay").classList.add("show");
  });
  render();
})();
