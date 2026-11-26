const API_PRODUCTS_URL = "https://dummyjson.com/products?limit=60";
const CART_STORAGE_KEY = "erasoft_cart";
const TARGET_PRODUCT_COUNT = 24;

const MAKEUP_CATALOG = [
  {
    title: "Velvet Matte Liquid Lipstick",
    brand: "EraSoft Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Airbrush Loose Setting Powder",
    brand: "EraSoft Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Soft Pinch Liquid Blush",
    brand: "EraSoft Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Lash Sculpt Volumizing Mascara",
    brand: "EraSoft Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Glass Shine Lip Gloss",
    brand: "EraSoft Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Radiant Silk Foundation",
    brand: "EraSoft Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Champagne Glow Highlighter",
    brand: "EraSoft Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Warm Nude Eyeshadow Palette",
    brand: "EraSoft Beauty",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?auto=format&fit=crop&w=800&q=80"
  }
];

const UNWANTED_KEYWORDS = [
  "beef",
  "steak",
  "cat",
  "dog",
  "pet",
  "chicken",
  "meat",
  "oil",
  "cucumber",
  "eggs",
  "fish",
  "food",
  "grocery",
  "groceries",
  "lamb",
  "rice"
];

let loadedProducts = [];

function isUnwantedItem(product) {
  const category = String(product.category || "").toLowerCase();
  const title = String(product.title || "").toLowerCase();
  const description = String(product.description || "").toLowerCase();

  if (category === "groceries" || category.includes("pet")) {
    return true;
  }

  return UNWANTED_KEYWORDS.some(
    (keyword) => title.includes(keyword) || description.includes(keyword)
  );
}

function normalizeProduct(product, index) {
  if (!isUnwantedItem(product)) {
    return {
      ...product,
      title: product.title,
      brand: product.brand || "EraSoft Beauty",
      category: product.category || "beauty",
      price: Number(product.price) || 0,
      thumbnail: product.thumbnail
    };
  }

  const fallback = MAKEUP_CATALOG[index % MAKEUP_CATALOG.length];
  return {
    ...product,
    title: fallback.title,
    brand: fallback.brand,
    category: fallback.category,
    price: Number(product.price) || 19.99,
    thumbnail: fallback.image
  };
}

function readCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartBadge(cart);
}

function updateCartBadge(cart = readCart()) {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  const totalCount = cart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  badge.textContent = String(totalCount);
}

function addProductToCartById(productId) {
  const product = loadedProducts.find((item) => String(item.id) === String(productId));
  if (!product) return;

  const cart = readCart();
  const existing = cart.find((item) => String(item.id) === String(product.id));

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      shade: product.brand || product.category || "Beauty",
      price: Number(product.price) || 0,
      image: product.thumbnail,
      quantity: 1
    });
  }

  writeCart(cart);
}

function renderLoadingState(row) {
  row.innerHTML = `
    <div class="col-12 text-center py-5">
      <div class="spinner-border text-dark" role="status"></div>
      <p class="mt-2 text-muted mb-0">Loading products...</p>
    </div>
  `;
}

function renderErrorState(row, message) {
  row.innerHTML = `
    <div class="col-12">
      <div class="alert alert-danger" role="alert">
        Failed to load products: ${message}
      </div>
    </div>
  `;
}

function renderApiProducts(products) {
  const row = document.getElementById("productsRow");
  if (!row) return;

  row.innerHTML = products
    .map((product) => {
      const detailsUrl = `./single-product.html?id=${encodeURIComponent(product.id)}`;
      const specLine = product.brand ? `${product.brand} • ${product.category}` : product.category;

      return `
        <div class="col-12 col-sm-6 col-lg-3">
          <div class="product-card">
            <a href="${detailsUrl}">
              <img src="${product.thumbnail}" alt="${product.title}" loading="lazy" />
            </a>
            <div class="product-body">
              <a href="${detailsUrl}" class="text-decoration-none text-dark">
                <h2 class="h6 fw-bold mb-1">${product.title}</h2>
              </a>
              <p class="product-specs mb-3">${specLine}</p>
              <div class="mt-auto d-flex justify-content-between align-items-center gap-2">
                <span class="product-price">$${Number(product.price).toFixed(2)}</span>
                <div class="d-flex gap-1">
                  <a href="${detailsUrl}" class="btn btn-outline-dark btn-sm">Details</a>
                  <button
                    type="button"
                    class="btn btn-dark btn-sm add-to-cart-btn"
                    data-id="${product.id}"
                  >
                    <i class="bi bi-cart-plus"></i> Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  row.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      addProductToCartById(btn.dataset.id);
    });
  });
}

async function fetchProductsFromApi() {
  const row = document.getElementById("productsRow");
  if (!row) return;

  renderLoadingState(row);

  try {
    const response = await fetch(API_PRODUCTS_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    const rawList = Array.isArray(data.products) ? data.products : [];
    loadedProducts = rawList
      .slice(0, TARGET_PRODUCT_COUNT)
      .map((product, index) => normalizeProduct(product, index));

    renderApiProducts(loadedProducts);
  } catch (error) {
    renderErrorState(row, error.message || "Network error");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  fetchProductsFromApi();
});