const CART_KEY = "erasoft_cart";
const FREE_SHIPPING_LIMIT = 50;
const SHIPPING_COST = 5.0;

function loadCartItems() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistCartItems(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCartPage();
}

function formatPrice(value) {
  return `$${Number(value || 0).toFixed(2)}`;
}

function changeItemQuantity(productId, delta) {
  const cart = loadCartItems();
  const item = cart.find((entry) => String(entry.id) === String(productId));
  if (!item) return;

  const nextQty = (Number(item.quantity) || 1) + delta;
  if (nextQty <= 0) {
    persistCartItems(cart.filter((entry) => String(entry.id) !== String(productId)));
    return;
  }

  item.quantity = nextQty;
  persistCartItems(cart);
}

function removeCartItem(productId) {
  const filtered = loadCartItems().filter((entry) => String(entry.id) !== String(productId));
  persistCartItems(filtered);
}

function updateOrderSummary(cart) {
  const countEl = document.getElementById("cartItemsCount");
  const subtotalEl = document.getElementById("cartSubtotal");
  const shippingEl = document.getElementById("cartShipping");
  const totalEl = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const totalCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  if (countEl) countEl.textContent = `${totalCount} ${totalCount === 1 ? "Item" : "Items"}`;
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (shippingEl) shippingEl.textContent = subtotal > 0 && shipping === 0 ? "Free" : formatPrice(shipping);
  if (totalEl) totalEl.textContent = formatPrice(total);
  if (checkoutBtn) checkoutBtn.disabled = cart.length === 0;
}

function renderCartPage() {
  const container = document.getElementById("cartItemsContainer");
  if (!container) return;

  const cart = loadCartItems();
  updateOrderSummary(cart);

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-message">
        <i class="bi bi-cart-x"></i>
        <h5>Your Cart Is Empty</h5>
        <p>Start shopping and add your favorite products.</p>
        <a href="./index.html" class="continue-shopping-btn">Continue Shopping</a>
      </div>
    `;
    return;
  }

  container.innerHTML = cart
    .map((item) => {
      const qty = Number(item.quantity) || 1;
      const price = Number(item.price) || 0;
      const itemTitle = item.title || item.name || "Product";
      const shadeText = item.shade ? ` (${item.shade})` : "";

      return `
        <div class="cart-item" data-id="${item.id}">
          <img class="cart-item-image" src="${item.image}" alt="${itemTitle}">
          <div class="cart-item-details">
            <div class="cart-item-title">${itemTitle}${shadeText}</div>
            <div class="cart-item-price">${formatPrice(price * qty)}</div>
            <div class="cart-item-actions">
              <button type="button" class="quantity-btn btn-minus" data-id="${item.id}">-</button>
              <span class="quantity-value">${qty}</span>
              <button type="button" class="quantity-btn btn-plus" data-id="${item.id}">+</button>
              <button type="button" class="remove-item-btn" data-id="${item.id}">Remove</button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".btn-minus").forEach((btn) => {
    btn.addEventListener("click", () => changeItemQuantity(btn.dataset.id, -1));
  });

  container.querySelectorAll(".btn-plus").forEach((btn) => {
    btn.addEventListener("click", () => changeItemQuantity(btn.dataset.id, 1));
  });

  container.querySelectorAll(".remove-item-btn").forEach((btn) => {
    btn.addEventListener("click", () => removeCartItem(btn.dataset.id));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCartPage();

  document.getElementById("checkoutBtn")?.addEventListener("click", () => {
    if (loadCartItems().length === 0) return;
    localStorage.removeItem(CART_KEY);
    renderCartPage();
    const container = document.getElementById("cartItemsContainer");
    if (container) {
      container.innerHTML = `
        <div class="empty-cart-message">
          <i class="bi bi-check-circle"></i>
          <h5>Order Placed</h5>
          <p>Thank you for shopping with EraSoft.</p>
          <a href="./index.html" class="continue-shopping-btn">Continue Shopping</a>
        </div>
      `;
    }
  });
});