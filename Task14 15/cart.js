const CART_STORAGE_KEY = "eraasoft_cart";
const cartItemsContainer = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart-btn");

function getCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function updateCartSummary(cart) {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartCountEl) {
    cartCountEl.textContent = totalCount;
  }
  if (cartTotalEl) {
    cartTotalEl.textContent = totalPrice.toFixed(2);
  }
}

function changeQuantity(productId, delta) {
  const cart = getCart();
  const target = cart.find((item) => item.id === productId);
  if (!target) return;

  target.quantity += delta;
  const updatedCart = cart.filter((item) => item.quantity > 0);
  saveCart(updatedCart);
  renderCart();
}

function removeItem(productId) {
  const updatedCart = getCart().filter((item) => item.id !== productId);
  saveCart(updatedCart);
  renderCart();
}

function clearCart() {
  saveCart([]);
  renderCart();
}

function renderCart() {
  const cart = getCart();
  updateCartSummary(cart);

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="col-12">
        <div class="alert alert-info mb-0">
          Your cart is empty. <a href="./index.html" class="alert-link">Browse products</a>
        </div>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="card-body d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div class="d-flex align-items-center gap-3">
              <img src="${item.image}" alt="${item.title}" class="cart-item-img rounded" />
              <div>
                <h5 class="mb-1">${item.title}</h5>
                <div class="text-muted">$${item.price.toFixed(2)} each</div>
              </div>
            </div>

            <div class="d-flex align-items-center gap-3">
              <div class="d-flex align-items-center gap-2">
                <button class="btn btn-outline-secondary btn-sm" onclick="changeQuantity(${item.id}, -1)">-</button>
                <span class="fw-bold">${item.quantity}</span>
                <button class="btn btn-outline-secondary btn-sm" onclick="changeQuantity(${item.id}, 1)">+</button>
              </div>

              <div class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</div>

              <button class="btn btn-outline-danger btn-sm" onclick="removeItem(${item.id})">
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", clearCart);
}

renderCart();