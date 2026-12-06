// State and safe browser storage
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};
let lang = storage.get("flameLang") || config.defaultLanguage;
if (!Object.hasOwn(translations, lang)) lang = "he";
let activeCategory = 0;
let cart = {};
try {
  const saved = JSON.parse(storage.get("flameCart") || "{}");
  for (const p of products.filter(p => p.available !== false)) {
    const qty = Number(saved?.[p.id]);
    if (Number.isSafeInteger(qty) && qty > 0) cart[p.id] = Math.min(qty, 999);
  }
} catch {}
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const t = key => translations[lang][key];
const formatPrice = value => `${config.currency}${value}`;

// Language and direction
function setLanguage(next) {
  if (!Object.hasOwn(translations, next)) return;
  lang = next;
  storage.set("flameLang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  $$("[data-lang]").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  $$("[data-i18n]").forEach(el => { if (t(el.dataset.i18n) !== undefined) el.innerHTML = t(el.dataset.i18n); });
  $$("[data-i18n-placeholder]").forEach(el => el.placeholder = t(el.dataset.i18nPlaceholder));
  renderCategories();
  renderProducts();
  renderCart();
}

// Menu filtering and cards
function renderCategories() {
  $("#categories").innerHTML = t("cats").map((name, i) => `<button class="category-btn ${i === activeCategory ? "active" : ""}" data-category="${i}">${name}</button>`).join("");
}

function badgeHtml(type) {
  if (!type) return "";
  return `<span class="badge ${type === "recommended" ? "gold" : ""}">${t(type)}</span>`;
}

function visibleProducts() {
  const query = $("#searchInput").value.trim().toLocaleLowerCase(lang);
  return products.filter(p => {
    const categoryMatch = query ? true : (activeCategory === 0 ? p.pop : p.cat === activeCategory);
    if (p.available === false) return false;
    const searchMatch = !query || `${p.name[lang]} ${p.desc[lang]}`.toLocaleLowerCase(lang).includes(query);
    return categoryMatch && searchMatch;
  });
}

function renderProducts(animate=true) {
  const list = visibleProducts();
  $("#emptyState").hidden = list.length > 0;
  $("#productGrid").innerHTML = list.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name[lang]}" loading="lazy">
        <div class="badges">${badgeHtml(p.badge)}</div>
      </div>
      <div class="product-info">
        <div class="product-line"><h3>${p.name[lang]}</h3><strong>${formatPrice(p.price)}</strong></div>
        <p>${p.desc[lang]}</p>
        <div class="product-actions">
          <button class="details-btn" data-details="${p.id}">${t("details")} ↗</button>
          <button class="quick-add" data-add="${p.id}" aria-label="${t("addToOrder")}">＋</button>
        </div>
      </div>
    </article>`).join("");
  if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.gsap) {
    gsap.fromTo(".product-card", {opacity:0, y:25}, {opacity:1, y:0, duration:.55, stagger:.07, ease:"power2.out", clearProps:"all"});
  }
}

// Product details dialog
function openProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  $("#modalImage").src = p.image;
  $("#modalImage").alt = p.name[lang];
  $("#modalBadges").innerHTML = badgeHtml(p.badge);
  $("#modalCategory").textContent = t("cats")[p.cat];
  $("#modalTitle").textContent = p.name[lang];
  $("#modalDescription").textContent = p.desc[lang];
  $("#modalPrice").textContent = formatPrice(p.price);
  $("#modalAdd").dataset.add = p.id;
  document.body.classList.add("locked");
  $("#productModal").setAttribute("aria-hidden","false");
  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.to("#productModal",{autoAlpha:1,duration:.25});
    gsap.fromTo(".product-modal",{y:35,scale:.97},{y:0,scale:1,duration:.45,ease:"power3.out"});
  } else { $("#productModal").style.cssText = "opacity:1;visibility:visible"; }
}

function closeProduct() {
  const done = () => { $("#productModal").setAttribute("aria-hidden","true"); document.body.classList.remove("locked"); };
  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.to("#productModal",{autoAlpha:0,duration:.25,onComplete:done});
  else { $("#productModal").style.cssText = ""; done(); }
}

// Order basket
function addToCart(id) {
  if (!products.some(p => p.id === id)) return;
  cart[id] = Math.min(999, (cart[id] || 0) + 1);
  saveCart();
  showToast(t("added"));
  const target = $(".floating-cart");
  if (window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.fromTo(target,{scale:.92},{scale:1,duration:.45,ease:"back.out(3)",clearProps:"scale"});
}

function saveCart() {
  storage.set("flameCart", JSON.stringify(cart));
  renderCart();
}

function cartData() {
  return Object.entries(cart).filter(([,q]) => q > 0).map(([id,qty]) => ({product:products.find(p=>p.id===+id),qty})).filter(i => i.product);
}

function renderCart() {
  const items = cartData();
  const count = items.reduce((s,i)=>s+i.qty,0);
  const total = items.reduce((s,i)=>s+i.product.price*i.qty,0);
  $$(".cart-count").forEach(el => el.textContent = count);
  $("#floatingTotal").textContent = formatPrice(total);
  $(".floating-cart").classList.toggle("visible", count > 0);
  $("#cartEmpty").hidden = items.length > 0;
  $("#cartItems").hidden = items.length === 0;
  $("#cartItems").innerHTML = items.map(({product:p,qty}) => `
    <div class="cart-item">
      <img src="${p.image}" alt="${p.name[lang]}">
      <div><h4>${p.name[lang]}</h4><strong>${formatPrice(p.price * qty)}</strong>
        <div class="qty-control"><button data-qty="${p.id}" data-change="-1">−</button><span>${qty}</span><button data-qty="${p.id}" data-change="1">+</button></div>
      </div>
      <button class="remove-item" data-remove="${p.id}" aria-label="Remove">×</button>
    </div>`).join("");
  $("#cartSubtotal").textContent = formatPrice(total);
  $("#whatsappOrder").disabled = items.length === 0;
}

function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#drawerOverlay").classList.add("visible");
  $("#cartDrawer").setAttribute("aria-hidden","false");
  document.body.classList.add("locked");
}
function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#drawerOverlay").classList.remove("visible");
  $("#cartDrawer").setAttribute("aria-hidden","true");
  document.body.classList.remove("locked");
}
function showToast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(()=>$("#toast").classList.remove("show"),1800);
}
// Order checkout
function sendWhatsApp() {
  const items = cartData();
  if (!items.length) return;
  const lines = items.map(({product:p,qty})=>`• ${p.name[lang]} × ${qty} — ${formatPrice(p.price*qty)}`);
  const total = items.reduce((s,i)=>s+i.product.price*i.qty,0);
  const message = `${t("orderHeading").replace("FLAME BURGER", config.name)}\n\n${lines.join("\n")}\n\n${t("subtotal")}: ${formatPrice(total)}${config.demo ? "\n\n(Demo order)" : ""}`;
  if (!config.whatsapp) {
    alert(message + "\n\nDemo only — configure WhatsApp in js/data/config.js.");
    return;
  }
  window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}


document.addEventListener("click", e => {
  const langBtn=e.target.closest("[data-lang]"), catBtn=e.target.closest("[data-category]"), details=e.target.closest("[data-details]");
  const add=e.target.closest("[data-add]"), qty=e.target.closest("[data-qty]"), remove=e.target.closest("[data-remove]");
  if(langBtn) setLanguage(langBtn.dataset.lang);
  if(catBtn){ activeCategory=+catBtn.dataset.category; renderCategories(); renderProducts(); }
  if(details) openProduct(+details.dataset.details);
  if(add){ addToCart(+add.dataset.add); if(add.id==="modalAdd") closeProduct(); }
  if(qty){ cart[qty.dataset.qty]=Math.min(999,Math.max(0,(cart[qty.dataset.qty]||0)+Number(qty.dataset.change))); saveCart(); }
  if(remove){ delete cart[remove.dataset.remove]; saveCart(); }
  if(e.target.closest("[data-open-cart]")) openCart();
  if(e.target.closest("[data-close-cart]") || e.target.id==="drawerOverlay") closeCart();
  if(e.target.closest("[data-close-modal]") || e.target.id==="productModal") closeProduct();
});
$("#searchInput").addEventListener("input",()=>renderProducts());
$("#whatsappOrder").addEventListener("click",sendWhatsApp);
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ closeProduct(); closeCart(); }});
window.addEventListener("scroll",()=>$("#header").classList.toggle("scrolled",scrollY>30),{passive:true});
// Apply restaurant settings and avoid a QR code that points to a local file.
function applyConfig() {
  document.title = `${config.name} | Digital Menu`;
  $$(".brand strong").forEach(el => el.textContent = config.brandTop);
  $$(".brand small").forEach(el => el.textContent = config.brandBottom);
  $(".hero-burger").src = config.heroImage;
  $(".story-image img").src = config.storyImage;
  $(".rating > strong").textContent = config.rating;
  $(".hero-bottom > span:first-child").textContent = config.established;
  $(".hero-bottom > span:last-child").textContent = config.city;
  $("#contactPhone").textContent = config.phone;
  $("#contactEmail").textContent = config.email;
  $(".footer-credit strong").textContent = `Designed & Developed by ${config.developer}`;
  $(".footer-credit span").textContent = config.tagline;
  $("#demoLabel").textContent = `© ${new Date().getFullYear()} — ${config.demo ? "DEMO PROJECT" : config.name}`;
  const links = { contactWhatsapp: config.whatsapp ? `https://wa.me/${config.whatsapp}` : "", contactInstagram: config.instagram, contactMaps: config.maps };
  for (const [id, url] of Object.entries(links)) {
    const el = document.getElementById(id);
    if (url) el.href = url; else el.hidden = true;
  }
 const url = config.menuUrl || window.location.href;

$(".qr-block").hidden = false;

$("#qrCode").src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&bgcolor=ffffff&color=0d0b09&data=${encodeURIComponent(url)}`;
}
applyConfig();

setLanguage(lang);
initAnimations();
