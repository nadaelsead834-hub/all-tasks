const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 129.99,
    description: "Over-ear wireless headphones with clear sound and soft ear cushions.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 199.99,
    description: "Fitness tracking smartwatch with heart rate monitor and notifications.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Running Sneakers",
    price: 89.99,
    description: "Lightweight breathable running shoes designed for daily comfort.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Classic Backpack",
    price: 59.99,
    description: "Durable everyday backpack with padded laptop compartment.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Mechanical Keyboard",
    price: 109.99,
    description: "Compact mechanical keyboard with tactile switches and backlight.",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Wireless Mouse",
    price: 39.99,
    description: "Ergonomic wireless mouse with smooth tracking and long battery life.",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    title: "Polarized Sunglasses",
    price: 49.99,
    description: "Stylish UV-protection sunglasses with lightweight frames.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    title: "Ceramic Coffee Mug",
    price: 19.99,
    description: "Minimalist ceramic mug ideal for hot coffee or tea.",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    title: "Desk Lamp",
    price: 44.99,
    description: "Modern LED desk lamp with adjustable brightness for study or work.",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    title: "Portable Speaker",
    price: 74.99,
    description: "Compact Bluetooth speaker delivering rich sound on the go.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11,
    title: "Leather Wallet",
    price: 34.99,
    description: "Slim bifold wallet with multiple card slots and cash pocket.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    title: "Stainless Water Bottle",
    price: 24.99,
    description: "Insulated water bottle that keeps drinks cold or hot for hours.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 13,
    title: "Gaming Controller",
    price: 64.99,
    description: "Responsive wireless controller with comfortable grip and precision sticks.",
    image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 14,
    title: "Cotton Hoodie",
    price: 54.99,
    description: "Soft fleece-lined hoodie made for everyday casual wear.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 15,
    title: "Digital Camera",
    price: 349.99,
    description: "Compact digital camera for sharp photos and travel memories.",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 16,
    title: "Fitness Yoga Mat",
    price: 29.99,
    description: "Non-slip exercise mat providing cushioning for workouts and stretching.",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80"
  }
];

const CART_STORAGE_KEY = "eraasoft_cart";
const productsRow = document.getElementById("products-row");
const cartCountEl = document.getElementById("cart-count");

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

function updateCartCount() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCountEl) {
    cartCountEl.textContent = totalItems;
  }
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const cart = getCart();
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCount();
}

function renderProducts() {
  if (!productsRow) return;

  productsRow.innerHTML = products
    .map(
      (product) => `
      <div class="col-12 col-sm-6 col-md-4 col-lg-3">
        <div class="card h-100 shadow-sm product-card">
          <img
            src="${product.image}"
            class="card-img-top"
            alt="${product.title}"
            style="height: 200px; object-fit: cover;"
          />
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.title}</h5>
            <p class="card-text text-muted small flex-grow-1">${product.description}</p>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <span class="fw-bold fs-5">$${product.price.toFixed(2)}</span>
              <button
                class="btn btn-primary btn-sm"
                onclick="addToCart(${product.id})"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

updateCartCount();
renderProducts();