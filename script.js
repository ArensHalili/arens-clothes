/* ---------- DATA ---------- */
const PRODUCTS = [
  { id: 1, name: { en: "Oversized Tee", sq: "Bluzë Oversize" }, price: 39, img: "images/p1.jpg" },
  { id: 2, name: { en: "Grey Hoodie", sq: "Hoodie Gri" }, price: 79, img: "images/p2.jpg" },
  { id: 3, name: { en: "White Cotton Tee", sq: "Bluzë e Bardhë" }, price: 35, img: "images/p3.jpg" },
  { id: 4, name: { en: "Black Essential Tee", sq: "Bluzë Bazë e Zezë" }, price: 42, img: "images/p4.jpg" },
  { id: 5, name: { en: "Heavy Hoodie", sq: "Hoodie i Trashë" }, price: 95, img: "images/p5.jpg" },
  { id: 6, name: { en: "Clean White Tee", sq: "Bluzë Minimaliste" }, price: 38, img: "images/p6.jpg" }
];

const I18N = {
  en: {
    nav_home:"Home",nav_shop:"Shop",nav_collections:"Collections",nav_about:"About",nav_contact:"Contact",
    hero_eyebrow:"NEW SEASON 2026",hero_title:"Essentials, refined.",
    hero_sub:"Minimal silhouettes in black, white and grey. Made to last.",
    shop_now:"Shop Now",shop_title:"Shop",add:"Add to Cart",added:"Added ✓",
    col_title:"Collections",col_1:"Monochrome",col_1_d:"Pure black essentials.",col_2:"Winter",col_2_d:"Heavyweight comfort.",col_3:"Basics",col_3_d:"Everyday staples.",
    about_title:"About Us",
    about_p1:"Arens Clothes was born from a simple idea: fewer pieces, better made. Every garment is designed in a restrained palette and cut for a clean, modern fit.",
    about_p2:"We work with durable fabrics and small production runs, so what you wear stays with you season after season.",
    contact_title:"Contact",ph_name:"Name",ph_email:"Email",ph_msg:"Message",send:"Send",
    sent:"Thank you! We will get back to you soon.",
    cart_title:"Your Cart",total:"Total",checkout:"Checkout",empty:"Your cart is empty.",
    footer_tag:"Minimal essentials, made to last.",
    checkout_msg:"Thank you for your order!"
  },
  sq: {
    nav_home:"Kryefaqja",nav_shop:"Dyqani",nav_collections:"Koleksionet",nav_about:"Rreth Nesh",nav_contact:"Kontakt",
    hero_eyebrow:"SEZONI I RI 2026",hero_title:"Esencialet, të rafinuara.",
    hero_sub:"Silueta minimaliste në të zezë, të bardhë dhe gri. Bërë për të zgjatur.",
    shop_now:"Bli Tani",shop_title:"Dyqani",add:"Shto në Shportë",added:"U shtua ✓",
    col_title:"Koleksionet",col_1:"Monokrom",col_1_d:"Esenciale krejt të zeza.",col_2:"Dimër",col_2_d:"Rehati e ngrohtë.",col_3:"Bazike",col_3_d:"Për çdo ditë.",
    about_title:"Rreth Nesh",
    about_p1:"Arens Clothes lindi nga një ide e thjeshtë: më pak copë, të bëra më mirë. Çdo veshje dizajnohet me një paletë të përmbajtur dhe një prerje moderne.",
    about_p2:"Punojmë me pëlhura të qëndrueshme dhe prodhim në sasi të vogla, që ajo që vishni të të shoqërojë sezon pas sezoni.",
    contact_title:"Kontakt",ph_name:"Emri",ph_email:"Email",ph_msg:"Mesazhi",send:"Dërgo",
    sent:"Faleminderit! Do t'ju kontaktojmë së shpejti.",
    cart_title:"Shporta Juaj",total:"Totali",checkout:"Paguaj",empty:"Shporta është bosh.",
    footer_tag:"Esenciale minimaliste, bërë për të zgjatur.",
    checkout_msg:"Faleminderit për porosinë tuaj!"
  }
};

/* ---------- STATE ---------- */
let lang = localStorage.getItem("arens-lang") || "en";
let theme = localStorage.getItem("arens-theme") || "light";
let cart = JSON.parse(localStorage.getItem("arens-cart") || "[]");

const $ = (s) => document.querySelector(s);
const t = (k) => I18N[lang][k] || k;

/* ---------- THEME ---------- */
function applyTheme() {
  document.documentElement.setAttribute("data-theme", theme);
  $("#themeBtn").textContent = theme === "dark" ? "☀" : "☾";
  localStorage.setItem("arens-theme", theme);
}
$("#themeBtn").addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; applyTheme(); });

/* ---------- LANGUAGE ---------- */
function applyLang() {
  document.documentElement.setAttribute("lang", lang);
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $("#langBtn").textContent = lang === "en" ? "EN" : "SQ";
  localStorage.setItem("arens-lang", lang);
  renderProducts();
  renderCart();
}
$("#langBtn").addEventListener("click", () => { lang = lang === "en" ? "sq" : "en"; applyLang(); });

/* ---------- PRODUCTS ---------- */
function renderProducts() {
  $("#products").innerHTML = PRODUCTS.map(p => `
    <article class="card reveal">
      <div class="thumb"><img src="${p.img}" alt="${p.name[lang]}" loading="lazy" /></div>
      <div class="card-body">
        <h3>${p.name[lang]}</h3>
        <span class="price">&euro;${p.price}</span>
        <button class="add" data-id="${p.id}">${t("add")}</button>
      </div>
    </article>`).join("");
  document.querySelectorAll(".add").forEach(btn => {
    btn.addEventListener("click", () => {
      addToCart(Number(btn.dataset.id));
      const old = btn.textContent;
      btn.textContent = t("added");
      setTimeout(() => (btn.textContent = old), 1200);
    });
  });
  observeReveals();
}

/* ---------- CART ---------- */
function save() { localStorage.setItem("arens-cart", JSON.stringify(cart)); }
function addToCart(id) {
  const item = cart.find(i => i.id === id);
  if (item) item.qty++; else cart.push({ id, qty: 1 });
  save(); renderCart(); openCart();
}
function changeQty(id, d) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  save(); renderCart();
}
function removeItem(id) { cart = cart.filter(i => i.id !== id); save(); renderCart(); }

function renderCart() {
  const box = $("#cartItems");
  if (!cart.length) {
    box.innerHTML = `<p class="note">${t("empty")}</p>`;
  } else {
    box.innerHTML = cart.map(i => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return `<div class="cart-item">
        <img src="${p.img}" alt="${p.name[lang]}" />
        <div>
          <strong>${p.name[lang]}</strong>
          <div class="price">&euro;${p.price}</div>
          <div class="qty">
            <button data-minus="${p.id}">−</button><span>${i.qty}</span><button data-plus="${p.id}">+</button>
          </div>
        </div>
        <button class="remove" data-remove="${p.id}">✕</button>
      </div>`;
    }).join("");
    box.querySelectorAll("[data-minus]").forEach(b => b.onclick = () => changeQty(+b.dataset.minus, -1));
    box.querySelectorAll("[data-plus]").forEach(b => b.onclick = () => changeQty(+b.dataset.plus, 1));
    box.querySelectorAll("[data-remove]").forEach(b => b.onclick = () => removeItem(+b.dataset.remove));
  }
  const total = cart.reduce((s, i) => s + i.qty * PRODUCTS.find(p => p.id === i.id).price, 0);
  $("#cartTotal").textContent = "\u20AC" + total;
  $("#cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function openCart() { $("#cart").classList.add("open"); $("#backdrop").classList.add("show"); }
function closeCart() { $("#cart").classList.remove("open"); $("#backdrop").classList.remove("show"); closeMenu(); }
$("#cartBtn").onclick = openCart;
$("#closeCart").onclick = closeCart;
$("#backdrop").onclick = closeCart;
$("#checkout").onclick = () => {
  if (!cart.length) return;
  alert(t("checkout_msg"));
  cart = []; save(); renderCart(); closeCart();
};

/* ---------- MOBILE MENU ---------- */
function closeMenu() { $("#menu").classList.remove("open"); $("#burger").classList.remove("open"); }
$("#burger").onclick = () => { $("#menu").classList.toggle("open"); $("#burger").classList.toggle("open"); };
document.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", closeMenu));

/* ---------- CONTACT ---------- */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#formNote").textContent = t("sent");
  e.target.reset();
});

/* ---------- REVEAL ON SCROLL ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.15 });
function observeReveals() { document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el)); }

/* ---------- INIT ---------- */
applyTheme();
applyLang();
renderCart();
observeReveals();
