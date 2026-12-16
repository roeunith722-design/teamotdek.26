/* ============ ABA Shop - Application Logic ============ */

const PRODUCTS = [
  { id: 1,  name: "ទូរស័ព្ទ Samsung Galaxy A55 5G", category: "អេឡិចត្រូនិច", icon: "📱", price: 429, oldPrice: 499, rating: 4.8, badge: "ពេញនិយម" },
  { id: 2,  name: "កាសស្តាប់ Sony WH-1000XM5", category: "អេឡិចត្រូនិច", icon: "🎧", price: 279, oldPrice: 349, rating: 4.9, badge: "លក់ដាច់" },
  { id: 3,  name: "នាឡិកាឆ្លាតវៃ Smart Watch S9", category: "អេឡិចត្រូនិច", icon: "⌚", price: 89, oldPrice: 119, rating: 4.6, badge: "" },
  { id: 4,  name: "អេក្រង់ Laptop 15.6\" Core i5", category: "អេឡិចត្រូនិច", icon: "💻", price: 649, oldPrice: 729, rating: 4.7, badge: "ថ្មី" },
  { id: 5,  name: "អំពូល LED បំភ្លឺបន្ទប់", category: "ផ្ទះ & ផ្ទះបាយ", icon: "💡", price: 12, oldPrice: 18, rating: 4.4, badge: "" },
  { id: 6,  name: "ចង្ក្រានអគ្គិសនី ២ ក្បាល", category: "ផ្ទះ & ផ្ទះបាយ", icon: "🍳", price: 45, oldPrice: 59, rating: 4.5, badge: "" },
  { id: 7,  name: "កាហ្វេម៉ាស៊ីនចំហុយ Delonghi", category: "ផ្ទះ & ផ្ទះបាយ", icon: "☕", price: 129, oldPrice: 159, rating: 4.8, badge: "លក់ដាច់" },
  { id: 8,  name: "ធុងទឹកត្រជាក់ ២០ លីត្រ", category: "ផ្ទះ & ផ្ទះបាយ", icon: "🧊", price: 35, oldPrice: 45, rating: 4.3, badge: "" },
  { id: 9,  name: "អាវយឺតបោះពុម្ព Khmer Style", category: "សម្លៀកបំពាក់", icon: "👕", price: 15, oldPrice: 22, rating: 4.6, badge: "ថ្មី" },
  { id: 10, name: "ស្បែកជើងកីឡា Nike Runner", category: "សម្លៀកបំពាក់", icon: "👟", price: 79, oldPrice: 99, rating: 4.7, badge: "" },
  { id: 11, name: "កាបូបស្ពាយ ធន់ទឹក", category: "សម្លៀកបំពាក់", icon: "🎒", price: 32, oldPrice: 42, rating: 4.5, badge: "" },
  { id: 12, name: "វ៉ែនតាការពារកម្ដៅ UV400", category: "សម្លៀកបំពាក់", icon: "🕶️", price: 18, oldPrice: 25, rating: 4.2, badge: "" },
  { id: 13, name: "ក្រែមលាបមុខ វីតាមីន C", category: "សម្រស់", icon: "🧴", price: 22, oldPrice: 30, rating: 4.8, badge: "ពេញនិយម" },
  { id: 14, name: "ក្រែមការពារកម្ដៅ SPF 50+", category: "សម្រស់", icon: "🧴", price: 16, oldPrice: 21, rating: 4.7, badge: "" },
  { id: 15, name: "ម៉ាស៊ីនធ្វើមុខ Facial Steamer", category: "សម្រស់", icon: "💆", price: 38, oldPrice: 52, rating: 4.4, badge: "" },
  { id: 16, name: "ទឹកអប់ស្រីពិរោះ Jasmine", category: "សម្រស់", icon: "🌸", price: 26, oldPrice: 35, rating: 4.6, badge: "ថ្មី" },
  { id: 17, name: "ដបទឹកកីឡា ១ លីត្រ", category: "កីឡា", icon: "🏃", price: 9, oldPrice: 14, rating: 4.3, badge: "" },
  { id: 18, name: "ខ្សែហាត់ប្រាណ Resistance Band", category: "កីឡា", icon: "🏋️", price: 14, oldPrice: 20, rating: 4.5, badge: "" },
  { id: 19, name: "បាល់បោះ Size 7 ស្បែកពិត", category: "កីឡា", icon: "🏀", price: 29, oldPrice: 39, rating: 4.7, badge: "" },
  { id: 20, name: "ដំណើរកម្សាន្ត Yoga Mat", category: "កីឡា", icon: "🧘", price: 24, oldPrice: 32, rating: 4.6, badge: "លក់ដាច់" },
];

const CATEGORIES = [
  { name: "អេឡិចត្រូនិច", icon: "💻" },
  { name: "សម្លៀកបំពាក់", icon: "👕" },
  { name: "ផ្ទះ & ផ្ទះបាយ", icon: "🏠" },
  { name: "សម្រស់", icon: "💄" },
  { name: "កីឡា", icon: "⚽" },
  { name: "ទាំងអស់", icon: "🛍️" },
];

const STORAGE = { cart: "aba_shop_cart", wishlist: "aba_shop_wishlist" };
const FREE_SHIPPING = 50;

const state = {
  cart: load(STORAGE.cart, {}),
  wishlist: load(STORAGE.wishlist, []),
  category: "ទាំងអស់",
  search: "",
  sort: "featured",
};

/* ---------- Helpers ---------- */
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function money(n) { return "$" + n.toFixed(2); }
function getProduct(id) { return PRODUCTS.find(p => p.id === id); }
function $(sel) { return document.querySelector(sel); }

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ---------- Categories ---------- */
function renderCategories() {
  $("#categoryGrid").innerHTML = CATEGORIES.map(c => {
    const count = c.name === "ទាំងអស់" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === c.name).length;
    return `<button class="category ${state.category === c.name ? "active" : ""}" data-category="${c.name}">
      <div class="category__icon">${c.icon}</div>
      <span class="category__name">${c.name}</span>
      <span class="category__count">${count} ផលិតផល</span>
    </button>`;
  }).join("");

  document.querySelectorAll(".category").forEach(btn => {
    btn.addEventListener("click", () => setCategory(btn.dataset.category));
  });
}

function setCategory(name) {
  state.category = name;
  renderCategories();
  renderProducts();
  document.querySelectorAll(".nav__link").forEach(l => l.classList.remove("active"));
  $("#products").scrollIntoView({ behavior: "smooth" });
}

/* ---------- Products ---------- */
function getVisibleProducts() {
  let list = PRODUCTS.filter(p => {
    const matchCat = state.category === "ទាំងអស់" || p.category === state.category;
    const q = state.search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderProducts() {
  const list = getVisibleProducts();
  $("#resultText").textContent = `បង្ហាញ ${list.length} ផលិតផល` +
    (state.category !== "ទាំងអស់" ? ` ក្នុងប្រភេទ «${state.category}»` : "");
  $("#emptyState").hidden = list.length > 0;

  $("#productGrid").innerHTML = list.map(p => {
    const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const fav = state.wishlist.includes(p.id);
    return `<article class="product">
      <div class="product__image">
        ${p.badge ? `<span class="product__badge">${p.badge}</span>` : ""}
        ${discount ? `<span class="product__discount">-${discount}%</span>` : ""}
        <button class="product__fav ${fav ? "active" : ""}" data-fav="${p.id}" aria-label="ចំណូលចិត្ត">${fav ? "❤️" : "🤍"}</button>
        ${p.icon}
      </div>
      <div class="product__body">
        <span class="product__category">${p.category}</span>
        <h3 class="product__name">${p.name}</h3>
        <div class="product__rating">★ ${p.rating} <span>( ${120 + p.id * 7} ពិន្ទុ )</span></div>
        <div class="product__price"><strong>${money(p.price)}</strong>${p.oldPrice ? `<del>${money(p.oldPrice)}</del>` : ""}</div>
        <button class="product__add" data-add="${p.id}">🛒 បន្ថែមទៅកន្ត្រក</button>
      </div>
    </article>`;
  }).join("");

  document.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => addToCart(+b.dataset.add)));
  document.querySelectorAll("[data-fav]").forEach(b => b.addEventListener("click", () => toggleWishlist(+b.dataset.fav)));
}

/* ---------- Cart ---------- */
function cartItems() {
  return Object.entries(state.cart).map(([id, qty]) => ({ product: getProduct(+id), qty })).filter(i => i.product);
}
function cartTotal() { return cartItems().reduce((s, i) => s + i.product.price * i.qty, 0); }
function cartCount() { return Object.values(state.cart).reduce((s, q) => s + q, 0); }

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  save(STORAGE.cart, state.cart);
  updateBadges();
  renderCart();
  toast("បានបន្ថែមទៅកន្ត្រកហើយ ✓");
}
function changeQty(id, delta) {
  state.cart[id] = (state.cart[id] || 0) + delta;
  if (state.cart[id] <= 0) delete state.cart[id];
  save(STORAGE.cart, state.cart);
  updateBadges();
  renderCart();
}
function removeFromCart(id) {
  delete state.cart[id];
  save(STORAGE.cart, state.cart);
  updateBadges();
  renderCart();
  toast("បានលុបចេញពីកន្ត្រក");
}
function renderCart() {
  const items = cartItems();
  $("#drawerCount").textContent = `(${cartCount()})`;
  $("#cartItems").innerHTML = items.length ? items.map(({ product: p, qty }) => `
    <div class="cart-item">
      <div class="cart-item__img">${p.icon}</div>
      <div class="cart-item__info">
        <div class="cart-item__name">${p.name}</div>
        <div class="cart-item__price">${money(p.price)}</div>
        <div class="qty">
          <button data-qty="-1" data-id="${p.id}" aria-label="បន្ថយ">−</button>
          <span>${qty}</span>
          <button data-qty="1" data-id="${p.id}" aria-label="បន្ថែម">+</button>
          <button class="cart-item__remove" data-remove="${p.id}">លុប</button>
        </div>
      </div>
    </div>`).join("") : `<div class="drawer-empty"><div>🛒</div><p>កន្ត្រករបស់អ្នកនៅទំនេរ។</p></div>`;

  const total = cartTotal();
  $("#cartSubtotal").textContent = money(total);
  $("#checkoutBtn").disabled = items.length === 0;
  const note = $("#shippingNote");
  if (total >= FREE_SHIPPING) {
    note.textContent = "🎉 អ្នកទទួលបានឥតគិតថ្លៃដឹកជញ្ជូន!";
    note.classList.add("free");
  } else {
    note.textContent = `បន្ថែម ${money(FREE_SHIPPING - total)} ដើម្បីឥតគិតថ្លៃដឹកជញ្ជូន`;
    note.classList.remove("free");
  }
  $("#checkoutTotal").textContent = money(total);

  document.querySelectorAll("[data-qty]").forEach(b => b.addEventListener("click", () => changeQty(+b.dataset.id, +b.dataset.qty)));
  document.querySelectorAll("[data-remove]").forEach(b => b.addEventListener("click", () => removeFromCart(+b.dataset.id)));
}

/* ---------- Wishlist ---------- */
function toggleWishlist(id) {
  const i = state.wishlist.indexOf(id);
  if (i >= 0) state.wishlist.splice(i, 1);
  else state.wishlist.push(id);
  save(STORAGE.wishlist, state.wishlist);
  updateBadges();
  renderProducts();
  renderWishlist();
  toast(i >= 0 ? "បានដកចេញពីចំណូលចិត្ត" : "បានបន្ថែមទៅចំណូលចិត្ត ❤️");
}
function renderWishlist() {
  $("#wishlistDrawerCount").textContent = `(${state.wishlist.length})`;
  $("#wishlistItems").innerHTML = state.wishlist.length ? state.wishlist.map(id => {
    const p = getProduct(id);
    return p ? `<div class="cart-item">
      <div class="cart-item__img">${p.icon}</div>
      <div class="cart-item__info">
        <div class="cart-item__name">${p.name}</div>
        <div class="cart-item__price">${money(p.price)}</div>
        <button class="cart-item__remove" data-unfav="${p.id}">ដកចេញ</button>
      </div>
      <button class="qty" data-addfav="${p.id}" style="align-self:center;padding:8px 12px;background:var(--blue);color:#fff;border-radius:8px;font-size:12px">ដាក់ក្នុងកន្ត្រក</button>
    </div>` : "";
  }).join("") : `<div class="drawer-empty"><div>❤️</div><p>គ្មានទំនិញដែលអ្នកចូលចិត្តទេ។</p></div>`;

  document.querySelectorAll("[data-unfav]").forEach(b => b.addEventListener("click", () => toggleWishlist(+b.dataset.unfav)));
  document.querySelectorAll("[data-addfav]").forEach(b => b.addEventListener("click", () => addToCart(+b.dataset.addfav)));
}
function updateBadges() {
  $("#cartCount").textContent = cartCount();
  $("#wishlistCount").textContent = state.wishlist.length;
}

/* ---------- Drawers / Modal ---------- */
function openDrawer(id) { closeAll(); $("#overlay").classList.add("open"); $(id).classList.add("open"); }
function closeAll() {
  $("#overlay").classList.remove("open");
  $("#cartDrawer").classList.remove("open");
  $("#wishlistDrawer").classList.remove("open");
  $("#checkoutModal").classList.remove("open");
}
function openCheckout() {
  if (!cartItems().length) return;
  closeAll();
  $("#checkoutModal").classList.add("open");
}

/* ---------- Events ---------- */
$("#cartBtn").addEventListener("click", () => openDrawer("#cartDrawer"));
$("#wishlistBtn").addEventListener("click", () => openDrawer("#wishlistDrawer"));
$("#closeCart").addEventListener("click", closeAll);
$("#closeWishlist").addEventListener("click", closeAll);
$("#closeCheckout").addEventListener("click", closeAll);
$("#overlay").addEventListener("click", closeAll);
$("#checkoutBtn").addEventListener("click", openCheckout);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

$("#menuBtn").addEventListener("click", () => $("#nav").classList.toggle("open"));
document.querySelectorAll(".nav__link[data-category]").forEach(link => {
  link.addEventListener("click", () => setCategory(link.dataset.category));
});
document.querySelectorAll(".nav__link:not([data-category])").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav__link").forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    $("#nav").classList.remove("open");
  });
});

$("#searchForm").addEventListener("submit", e => {
  e.preventDefault();
  state.search = $("#searchInput").value.trim();
  renderProducts();
  $("#products").scrollIntoView({ behavior: "smooth" });
});
$("#sortSelect").addEventListener("change", e => { state.sort = e.target.value; renderProducts(); });
$("#resetFilters").addEventListener("click", () => {
  state.category = "ទាំងអស់"; state.search = ""; state.sort = "featured";
  $("#searchInput").value = ""; $("#sortSelect").value = "featured";
  renderCategories(); renderProducts();
});

$("#checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  const method = document.querySelector('input[name="payment"]:checked').value;
  const name = $("#custName").value.trim();
  const orderId = "ABA" + Math.floor(100000 + Math.random() * 900000);
  closeAll();
  e.target.reset();
  state.cart = {};
  save(STORAGE.cart, state.cart);
  updateBadges(); renderCart();
  toast(`បញ្ជាទិញ ${orderId} ជោគជ័យ! សូមទូទាត់តាម ${method}។ អរគុណ ${name}!`);
});

/* ---------- Init ---------- */
renderCategories();
renderProducts();
renderCart();
renderWishlist();
updateBadges();
