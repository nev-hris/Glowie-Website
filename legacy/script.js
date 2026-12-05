/* =========================================================
   GLOWIE WORLD – script.js
   1. Product data          ← edit drinks here
   2. Page elements
   3. Helpers
   4. Render product cards
   5. Carousel (arrows on desktop, swipe + dots on mobile)
   6. Cart
   7. Search
   8. Pages (switching between Home, Shop, Offers…)
   9. Image protection
   10. Navigation & misc
   ========================================================= */

/* ---------- 1. PRODUCT DATA ----------
   To add a drink, copy one block and change the values.
   - color: used for the little dot in the cart
   - image: the capsule photo in the assets folder
   - icon:  the benefit icon in the top-left corner of the card    */
const products = [
  { id: "beetroot-latte", name: "Beetroot Latte", benefit: "Collagen",        price: 2.99, rating: 4.8, color: "#f3a9b6", image: "../assets/capsulepink.jpg",   icon: "../assets/collagen.svg" },
  { id: "matcha-mint",    name: "Matcha Mint",    benefit: "L-Theanine",      price: 3.49, rating: 4.7, color: "#a9d6ad", image: "../assets/capsulegreen.jpg",  icon: "../assets/ltheanine.svg" },
  { id: "salted-caramel", name: "Salted Caramel", benefit: "Biotin Complex",  price: 2.99, rating: 4.9, color: "#eab27a", image: "../assets/capsuleorange.jpg", icon: "../assets/bioten.svg" },
  { id: "blue-velvet",    name: "Blue Velvet",    benefit: "Antioxidants",    price: 3.49, rating: 4.2, color: "#8fbbe3", image: "../assets/capsuleblue.jpg",   icon: "../assets/antioxidant.svg" },
  { id: "golden-glow",    name: "Golden Glow",    benefit: "Pearl Powder",    price: 3.19, rating: 4.6, color: "#f0d36b", image: "../assets/capsuleyellow.jpg", icon: "../assets/pearlpowder.svg" },
  { id: "coconut-mocha",  name: "Coconut Mocha",  benefit: "Hydration Surge", price: 2.79, rating: 4.5, color: "#b98c74", image: "../assets/capsulebrown.jpg",  icon: "../assets/hydrationsurge.svg" },
];

/* ---------- 2. PAGE ELEMENTS ---------- */
const productTrack = document.getElementById("product-track");
const shopGrid = document.getElementById("shop-grid");
const prevButton = document.getElementById("carousel-prev");
const nextButton = document.getElementById("carousel-next");
const carouselDots = document.getElementById("carousel-dots");
const noResultsMessage = document.getElementById("no-results");

const cartToggleButton = document.getElementById("cart-toggle");
const cartCloseButton = document.getElementById("cart-close");
const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const cartItemsList = document.getElementById("cart-items");
const cartEmptyMessage = document.getElementById("cart-empty");
const cartTotalLabel = document.getElementById("cart-total");
const cartCountBadge = document.getElementById("cart-count");
const checkoutButton = document.getElementById("checkout-btn");

const searchToggleButton = document.getElementById("search-toggle");
const searchBar = document.getElementById("search-bar");
const searchInput = document.getElementById("search-input");

const navToggleButton = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
const getAppButton = document.getElementById("get-app-btn");
const toast = document.getElementById("toast");

const pages = document.querySelectorAll(".page");
// Nav links + the profile picture: these get highlighted for the current page
const navPageLinks = document.querySelectorAll(".nav-links a, .avatar");
const settingsForm = document.getElementById("settings-form");

/* ---------- 3. HELPERS ---------- */

// 2.99 → "2,99€" (European format, like the design)
function formatPrice(amount) {
  return amount.toFixed(2).replace(".", ",") + "€";
}

function findProduct(productId) {
  return products.find((product) => product.id === productId);
}

// Shows a short message at the bottom of the screen for 2 seconds
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2000);
}

/* ---------- 4. RENDER PRODUCT CARDS ---------- */

function createProductCardHTML(product) {
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-media">
        <span class="product-badge"><img src="${product.icon}" alt=""></span>
        <span class="product-rating">★ ${product.rating}</span>
        <div class="product-image-frame">
          <img class="product-image" src="${product.image}" alt="${product.name} capsule">
        </div>
      </div>
      <h3 class="product-name">${product.name}</h3>
      <p class="product-benefit">${product.benefit}</p>
      <div class="product-footer">
        <span class="product-price">${formatPrice(product.price)}</span>
        <button class="btn btn-order" data-id="${product.id}">Order Now</button>
      </div>
    </article>`;
}

// The same cards go in the home carousel and in the Shop page grid
function renderProducts() {
  const cardsHTML = products.map(createProductCardHTML).join("");
  productTrack.innerHTML = cardsHTML;
  shopGrid.innerHTML = cardsHTML;

  // One dot per drink under the carousel (only shown on mobile, see styles.css)
  carouselDots.innerHTML = products
    .map((product, index) => `<button class="dot" data-index="${index}" aria-label="Show ${product.name}"></button>`)
    .join("");
}

/* ---------- 5. CAROUSEL ---------- */

// Distance from one card to the next (card width + gap)
function getCardStep() {
  const firstCard = productTrack.querySelector(".product-card");
  const gap = parseFloat(getComputedStyle(productTrack).columnGap) || 0;
  return firstCard ? firstCard.offsetWidth + gap : 0;
}

function scrollCarousel(direction) {
  productTrack.scrollBy({ left: direction * getCardStep(), behavior: "smooth" });
}

function scrollToCard(index) {
  productTrack.scrollTo({ left: index * getCardStep(), behavior: "smooth" });
}

// Greys out an arrow at the ends, and highlights the dot of the current card
function updateCarouselControls() {
  const maxScroll = productTrack.scrollWidth - productTrack.clientWidth;
  prevButton.disabled = productTrack.scrollLeft <= 1;
  nextButton.disabled = productTrack.scrollLeft >= maxScroll - 1;

  const step = getCardStep();
  // At the very end, always highlight the last dot
  const currentIndex = productTrack.scrollLeft >= maxScroll - 1
    ? products.length - 1
    : Math.round(productTrack.scrollLeft / step);

  carouselDots.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("is-active", index === currentIndex);
  });
}

prevButton.addEventListener("click", () => scrollCarousel(-1));
nextButton.addEventListener("click", () => scrollCarousel(1));
productTrack.addEventListener("scroll", updateCarouselControls);
window.addEventListener("resize", updateCarouselControls);

carouselDots.addEventListener("click", (event) => {
  const dot = event.target.closest(".dot");
  if (dot) scrollToCard(Number(dot.dataset.index));
});

/* ---------- 6. CART ---------- */

// The cart stores quantities by product id, e.g. { "matcha-mint": 2 }
const cart = {};

function addToCart(productId) {
  cart[productId] = (cart[productId] || 0) + 1;
  updateCart();

  // Restart the "bump" animation on the badge
  cartCountBadge.classList.remove("bump");
  void cartCountBadge.offsetWidth; // forces the browser to notice the class was removed
  cartCountBadge.classList.add("bump");

  showToast(`${findProduct(productId).name} added to cart`);
}

function changeQuantity(productId, change) {
  cart[productId] += change;
  if (cart[productId] <= 0) delete cart[productId];
  updateCart();
}

function removeFromCart(productId) {
  delete cart[productId];
  updateCart();
}

// Redraws the cart list, total and badge from the cart object
function updateCart() {
  const productIds = Object.keys(cart);
  let totalPrice = 0;
  let totalItems = 0;

  cartItemsList.innerHTML = productIds
    .map((productId) => {
      const product = findProduct(productId);
      const quantity = cart[productId];
      totalPrice += product.price * quantity;
      totalItems += quantity;

      return `
        <li class="cart-item">
          <span class="cart-item-dot" style="background: ${product.color}"></span>
          <div>
            <p class="cart-item-name">${product.name}</p>
            <p class="cart-item-price">${formatPrice(product.price)} each</p>
            <button class="cart-item-remove" data-action="remove" data-id="${productId}">Remove</button>
          </div>
          <div class="qty-control">
            <button class="qty-btn" data-action="decrease" data-id="${productId}" aria-label="Decrease quantity">−</button>
            <span>${quantity}</span>
            <button class="qty-btn" data-action="increase" data-id="${productId}" aria-label="Increase quantity">+</button>
          </div>
        </li>`;
    })
    .join("");

  cartEmptyMessage.hidden = productIds.length > 0;
  cartTotalLabel.textContent = formatPrice(totalPrice);
  cartCountBadge.textContent = totalItems;
  cartCountBadge.classList.toggle("is-visible", totalItems > 0);
}

function openCart() {
  document.body.classList.add("cart-open", "no-scroll");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.body.classList.remove("cart-open", "no-scroll");
  cartDrawer.setAttribute("aria-hidden", "true");
}

// One listener for every "Order Now" button on the page (event delegation),
// so it works for the carousel, the Shop grid and the Recommended cards
document.addEventListener("click", (event) => {
  const orderButton = event.target.closest(".btn-order[data-id]");
  if (orderButton) addToCart(orderButton.dataset.id);
});

// One listener for all +, − and Remove buttons inside the cart
cartItemsList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;
  if (action === "increase") changeQuantity(id, 1);
  if (action === "decrease") changeQuantity(id, -1);
  if (action === "remove") removeFromCart(id);
});

checkoutButton.addEventListener("click", () => {
  if (Object.keys(cart).length === 0) {
    showToast("Your cart is empty");
    return;
  }
  // Demo only: empty the cart and show a thank-you message
  Object.keys(cart).forEach((productId) => delete cart[productId]);
  updateCart();
  closeCart();
  showToast("Thank you! Your order has been placed ☕");
});

cartToggleButton.addEventListener("click", openCart);
cartCloseButton.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

/* ---------- 7. SEARCH ---------- */

searchToggleButton.addEventListener("click", () => {
  const isOpen = searchBar.classList.toggle("is-open");
  searchToggleButton.setAttribute("aria-expanded", isOpen);
  if (isOpen) searchInput.focus();
});

// Typing opens the Shop page and hides cards whose name or benefit
// doesn't contain the typed text
searchInput.addEventListener("input", () => {
  if (location.hash !== "#shop") location.hash = "shop";

  const searchText = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  shopGrid.querySelectorAll(".product-card").forEach((card) => {
    const product = findProduct(card.dataset.id);
    const matches = `${product.name} ${product.benefit}`.toLowerCase().includes(searchText);
    card.hidden = !matches;
    if (matches) visibleCount++;
  });

  noResultsMessage.hidden = visibleCount > 0;
});

/* ---------- 8. PAGES ----------
   Every link like href="#shop" changes the address to ...index.html#shop.
   We read that name and show <section id="page-shop">, hiding the rest.
   This also makes the browser's Back button work between pages. */

function showCurrentPage() {
  const pageName = location.hash.replace("#", "") || "home";
  // Unknown names (or an empty "#") fall back to the home page
  const pageToShow = document.getElementById(`page-${pageName}`) || document.getElementById("page-home");

  pages.forEach((page) => {
    page.hidden = page !== pageToShow;
  });

  // Highlight the matching nav link (or the profile picture)
  navPageLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${pageName}`);
  });

  window.scrollTo(0, 0);
  updateCarouselControls(); // the carousel size can only be measured while it's visible
}

window.addEventListener("hashchange", showCurrentPage);

/* ---------- 9. IMAGE PROTECTION ----------
   Stops visitors from dragging images off the page or
   right-clicking / long-pressing them to "Save image as…".
   (Anyone using developer tools can still get them – that's expected.) */

document.addEventListener("contextmenu", (event) => {
  if (event.target.tagName === "IMG") event.preventDefault();
});

document.addEventListener("dragstart", (event) => {
  if (event.target.tagName === "IMG") event.preventDefault();
});

/* ---------- 10. NAVIGATION & MISC ---------- */

// Mobile hamburger menu
navToggleButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggleButton.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after choosing a link
navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("is-open");
    navToggleButton.setAttribute("aria-expanded", "false");
  }
});

getAppButton.addEventListener("click", (event) => {
  event.preventDefault();
  showToast("The Glowie app is coming soon!");
});

// Offers page: copy a promo code
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => {
    const code = button.dataset.copy;
    // Clipboard can fail when the file is opened directly, so we still show the code
    navigator.clipboard?.writeText(code).catch(() => {});
    showToast(`Code ${code} copied!`);
  });
});

// Any button with data-toast="..." just shows that message (demo placeholders)
document.querySelectorAll("[data-toast]").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.toast));
});

// Profile page: "save" the new name and email (demo – only updates the page)
settingsForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading
  document.getElementById("profile-name").textContent = document.getElementById("input-name").value;
  document.getElementById("profile-email").textContent = document.getElementById("input-email").value;
  showToast("Your details have been saved");
});

// Escape key closes the cart
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

/* ---------- START ---------- */
renderProducts();
updateCart();
showCurrentPage();
