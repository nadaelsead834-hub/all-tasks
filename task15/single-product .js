const SINGLE_PRODUCT_API = "https://dummyjson.com/products";
const SINGLE_CART_KEY = "erasoft_cart";

function getCartFromStorage() {
  try {
    const raw = localStorage.getItem(SINGLE_CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(cart) {
  localStorage.setItem(SINGLE_CART_KEY, JSON.stringify(cart));
}

function addProductToCart(product) {
  const cart = getCartFromStorage();
  const existing = cart.find((item) => String(item.id) === String(product.id));

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      shade: product.brand || product.category || "",
      price: Number(product.price) || 0,
      image: product.thumbnail,
      quantity: 1
    });
  }

  saveCartToStorage(cart);
}

function renderProductDetails(product) {
  const container = document.getElementById("singleProductContainer");
  if (!container) return;

  document.title = `${product.title} - EraSoft`;

  container.innerHTML = `
    <div class="product-image-box">
      <img src="${product.thumbnail}" alt="${product.title}" />
    </div>
    <div class="product-content">
      <span class="product-category">${product.category || "Product"}</span>
      <h1 class="product-title">${product.title}</h1>
      <p class="product-description">${product.description || ""}</p>
      <div class="product-meta">
        ${product.brand ? `<div><strong>Brand:</strong> ${product.brand}</div>` : ""}
        ${product.rating !== undefined ? `<div><strong>Rating:</strong> ${product.rating} / 5</div>` : ""}
        ${product.stock !== undefined ? `<div><strong>Stock:</strong> ${product.stock} available</div>` : ""}
      </div>
      <div class="product-price">$${Number(product.price).toFixed(2)}</div>
      <div class="d-flex flex-wrap gap-2 align-items-center">
        <button type="button" id="buyNowBtn" class="buy-btn">Add to Cart</button>
        <a href="./cart.html" class="btn btn-outline-dark">Go to Cart</a>
      </div>
      <div id="statusMsg" class="small text-success fw-semibold" role="status"></div>
    </div>
  `;

  document.getElementById("buyNowBtn")?.addEventListener("click", () => {
    addProductToCart(product);
    const msg = document.getElementById("statusMsg");
    if (msg) {
      msg.textContent = `Added "${product.title}" to cart.`;
    }
  });
}

async function loadSingleProductFromApi() {
  const container = document.getElementById("singleProductContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || "1";

  container.innerHTML = `
    <div class="p-4 text-center w-100">
      <div class="spinner-border text-dark" role="status"></div>
      <p class="mt-2 text-muted mb-0">Loading product details...</p>
    </div>
  `;

  try {
    const response = await fetch(`${SINGLE_PRODUCT_API}/${encodeURIComponent(productId)}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const product = await response.json();
    renderProductDetails(product);
  } catch (error) {
    container.innerHTML = `
      <div class="alert alert-danger w-100" role="alert">
        Could not load product details: ${error.message || "Network error"}
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const cartLink = document.getElementById("cartLink");
  if (cartLink) {
    cartLink.setAttribute("href", "./cart.html");
  }
  loadSingleProductFromApi();
});