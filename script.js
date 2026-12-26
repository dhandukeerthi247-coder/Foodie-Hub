// ========================================
// FOODIE HUB - ONLINE FOOD ORDERING WEBSITE
// JavaScript Functionality
// ========================================

// FOOD ITEMS
const foodItems = [
  {
    id: 1,
    name: "Hyderabadi Chicken Biryani",
    category: "Biryani",
    description: "Aromatic basmati rice, tender chicken & royal spices.",
    price: 249,
    rating: "4.9",
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 2,
    name: "Paneer Dum Biryani",
    category: "Biryani",
    description: "Fragrant dum-cooked rice with soft paneer and herbs.",
    price: 219,
    rating: "4.8",
    tag: "VEG FAVORITE",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 3,
    name: "Classic Margherita",
    category: "Pizza",
    description: "Golden crust, mozzarella, basil and rich tomato sauce.",
    price: 199,
    rating: "4.7",
    tag: "CLASSIC",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 4,
    name: "Farmhouse Pizza",
    category: "Pizza",
    description: "Loaded with peppers, olives, onion and extra cheese.",
    price: 299,
    rating: "4.8",
    tag: "LOADED",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 5,
    name: "The Big Cheese Burger",
    category: "Burgers",
    description: "Juicy patty, melted cheese, crisp lettuce and house sauce.",
    price: 179,
    rating: "4.9",
    tag: "CHEF'S PICK",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 6,
    name: "Crispy Veg Burger",
    category: "Burgers",
    description: "Crunchy veggie patty with fresh veggies and creamy dip.",
    price: 129,
    rating: "4.6",
    tag: "VEG",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 7,
    name: "Chocolate Lava Cake",
    category: "Desserts",
    description: "Warm chocolate cake with a gooey molten centre.",
    price: 119,
    rating: "4.9",
    tag: "MUST TRY",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 8,
    name: "Classic Cheesecake",
    category: "Desserts",
    description: "Creamy baked cheesecake with a buttery biscuit base.",
    price: 149,
    rating: "4.7",
    tag: "SWEET PICK",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 9,
    name: "Veg Hakka Noodles",
    category: "Chinese",
    description: "Wok-tossed noodles with crunchy vegetables and sauces.",
    price: 169,
    rating: "4.6",
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 10,
    name: "Chilli Paneer",
    category: "Chinese",
    description: "Paneer tossed in a tangy Indo-Chinese chilli sauce.",
    price: 189,
    rating: "4.8",
    tag: "SPICY",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 11,
    name: "Mango Smoothie",
    category: "Drinks",
    description: "A chilled, creamy mango blend made with real fruit.",
    price: 99,
    rating: "4.8",
    tag: "REFRESHING",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299e8c6?auto=format&fit=crop&w=700&q=80"
  },

  {
    id: 12,
    name: "Fresh Lime Cooler",
    category: "Drinks",
    description: "A zesty, sparkling cooler with a hint of mint.",
    price: 79,
    rating: "4.6",
    tag: "COOL PICK",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=700&q=80"
  }
];


// ========================================
// GLOBAL VARIABLES
// ========================================

const CART_KEY = "foodieHubCart";

let cart = loadCart();

let activeCategory = "All";

const $ = (selector) =>
  document.querySelector(selector);

const foodGrid = $("#foodGrid");

const cartDrawer = $("#cartDrawer");

const drawerBackdrop = $("#drawerBackdrop");

const checkoutModal = $("#checkoutModal");

const toast = $("#toast");


// ========================================
// LOAD CART FROM LOCAL STORAGE
// ========================================

function loadCart() {

  try {

    const saved = JSON.parse(
      localStorage.getItem(CART_KEY) || "[]"
    );

    return Array.isArray(saved)
      ? saved.filter(item =>
          foodItems.some(food => food.id === item.id) &&
          Number.isInteger(item.quantity) &&
          item.quantity > 0
        )
      : [];

  } catch {

    return [];

  }

}


// ========================================
// SAVE CART
// ========================================

function saveCart() {

  localStorage.setItem(
    CART_KEY,
    JSON.stringify(cart)
  );

}


// ========================================
// FORMAT PRICE IN INDIAN RUPEES
// ========================================

function money(amount) {

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);

}


// ========================================
// DISPLAY FOOD ITEMS
// ========================================

function renderFoods() {

  const term = $("#searchInput")
    .value
    .trim()
    .toLowerCase();

  const visible = foodItems.filter(food =>

    (activeCategory === "All" ||
      food.category === activeCategory) &&

    (
      food.name.toLowerCase().includes(term) ||
      food.description.toLowerCase().includes(term) ||
      food.category.toLowerCase().includes(term)
    )

  );

  foodGrid.innerHTML = visible.map((food, index) => `

    <article class="food-card"
      style="animation-delay:${index * 35}ms">

      <div class="food-image">

        <img
          src="${food.image}"
          alt="${food.name}"
          loading="lazy">

        <span class="food-tag">
          ${food.tag}
        </span>

      </div>

      <div class="food-info">

        <div class="food-title-row">

          <h3>${food.name}</h3>

          <span class="food-rating">
            ★ ${food.rating}
          </span>

        </div>

        <p>${food.description}</p>

        <div class="food-bottom">

          <span class="food-price">
            ${money(food.price)}
          </span>

          <button
            class="add-btn"
            data-add="${food.id}">

            ＋ Add

          </button>

        </div>

      </div>

    </article>

  `).join("");


  $("#emptyState").classList.toggle(
    "hidden",
    visible.length !== 0
  );

  $("#resultsText").textContent =
    `Showing ${visible.length} delicious ${
      visible.length === 1 ? "pick" : "picks"
    }`;

}


// ========================================
// CALCULATE CART TOTAL
// ========================================

function cartTotals() {

  const subtotal = cart.reduce((sum, item) => {

    return sum +
      foodItems.find(food => food.id === item.id).price *
      item.quantity;

  }, 0);

  const delivery =
    subtotal === 0 || subtotal >= 499
      ? 0
      : 30;

  return {
    subtotal,
    delivery,
    total: subtotal + delivery
  };

}


// ========================================
// DISPLAY SHOPPING CART
// ========================================

function renderCart() {

  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  $("#cartCount").textContent = count;

  $("#drawerItemCount").textContent = `(${count})`;

  $("#cartEmpty").classList.toggle(
    "hidden",
    cart.length !== 0
  );

  $("#cartSummary").classList.toggle(
    "hidden",
    cart.length === 0
  );


  $("#cartItems").innerHTML = cart.map(item => {

    const food = foodItems.find(
      product => product.id === item.id
    );

    return `

      <div class="cart-row">

        <img
          src="${food.image}"
          alt="${food.name}">

        <div>

          <h4>${food.name}</h4>

          <span class="cart-price">
            ${money(food.price * item.quantity)}
          </span>

          <div class="quantity-control">

            <button
              data-quantity="${food.id}"
              data-change="-1"
              aria-label="Decrease ${food.name}">

              −

            </button>

            <span>${item.quantity}</span>

            <button
              data-quantity="${food.id}"
              data-change="1"
              aria-label="Increase ${food.name}">

              ＋

            </button>

          </div>

        </div>

        <button
          class="remove-btn"
          data-remove="${food.id}"
          aria-label="Remove ${food.name}">

          ×

        </button>

      </div>

    `;

  }).join("");


  const totals = cartTotals();

  $("#subtotal").textContent =
    money(totals.subtotal);

  $("#deliveryFee").textContent =
    totals.delivery === 0
      ? (totals.subtotal === 0 ? money(0) : "FREE")
      : money(totals.delivery);

  $("#totalAmount").textContent =
    money(totals.total);

  $("#checkoutTotal").textContent =
    money(totals.total);

}


// ========================================
// ADD FOOD TO CART
// ========================================

function addToCart(id) {

  const existing = cart.find(
    item => item.id === id
  );

  if (existing) {

    existing.quantity++;

  } else {

    cart.push({
      id: id,
      quantity: 1
    });

  }

  saveCart();

  renderCart();

  showToast("Added to your cart!");

}


// ========================================
// INCREASE OR DECREASE QUANTITY
// ========================================

function changeQuantity(id, change) {

  const item = cart.find(
    product => product.id === id
  );

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {

    cart = cart.filter(
      product => product.id !== id
    );

  }

  saveCart();

  renderCart();

}


// ========================================
// REMOVE FOOD FROM CART
// ========================================

function removeFromCart(id) {

  cart = cart.filter(
    item => item.id !== id
  );

  saveCart();

  renderCart();

  showToast("Item removed from cart");

}


// ========================================
// OPEN SHOPPING CART
// ========================================

function openCart() {

  cartDrawer.classList.add("open");

  drawerBackdrop.classList.add("show");

  cartDrawer.setAttribute(
    "aria-hidden",
    "false"
  );

  document.body.style.overflow = "hidden";

}


// ========================================
// CLOSE SHOPPING CART
// ========================================

function closeCart() {

  cartDrawer.classList.remove("open");

  drawerBackdrop.classList.remove("show");

  cartDrawer.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.style.overflow = "";

}


// ========================================
// OPEN CHECKOUT
// ========================================

function openCheckout() {

  if (!cart.length) return;

  closeCart();

  checkoutModal.classList.add("show");

  document.body.style.overflow = "hidden";

}


// ========================================
// CLOSE CHECKOUT
// ========================================

function closeCheckout() {

  checkoutModal.classList.remove("show");

  document.body.style.overflow = "";

}


// ========================================
// SHOW TOAST MESSAGE
// ========================================

let toastTimer;

function showToast(message) {

  toast.textContent = message;

  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    toast.classList.remove("show");

  }, 2200);

}


// ========================================
// ADD TO CART BUTTON EVENT
// ========================================

foodGrid.addEventListener("click", event => {

  const button = event.target.closest("[data-add]");

  if (button) {

    addToCart(Number(button.dataset.add));

  }

});


// ========================================
// CART QUANTITY AND REMOVE EVENTS
// ========================================

$("#cartItems").addEventListener("click", event => {

  const quantityButton =
    event.target.closest("[data-quantity]");

  const removeButton =
    event.target.closest("[data-remove]");


  if (quantityButton) {

    changeQuantity(
      Number(quantityButton.dataset.quantity),
      Number(quantityButton.dataset.change)
    );

  }


  if (removeButton) {

    removeFromCart(
      Number(removeButton.dataset.remove)
    );

  }

});


// ========================================
// FOOD CATEGORY FILTER
// ========================================

$("#categoryList").addEventListener("click", event => {

  const chip = event.target.closest("[data-category]");

  if (!chip) return;

  activeCategory = chip.dataset.category;

  document.querySelectorAll(".category-chip")
    .forEach(button => {

      button.classList.toggle(
        "selected",
        button === chip
      );

    });

  renderFoods();

});


// ========================================
// FOOD SEARCH
// ========================================

$("#searchInput").addEventListener(
  "input",
  renderFoods
);


// ========================================
// CART BUTTON EVENTS
// ========================================

$("#openCartBtn").addEventListener(
  "click",
  openCart
);

$("#closeCartBtn").addEventListener(
  "click",
  closeCart
);

drawerBackdrop.addEventListener(
  "click",
  closeCart
);


// ========================================
// BROWSE MENU BUTTON
// ========================================

$("#browseMenuBtn").addEventListener("click", () => {

  closeCart();

  $("#menu").scrollIntoView({
    behavior: "smooth"
  });

});


// ========================================
// CHECKOUT BUTTON EVENTS
// ========================================

$("#checkoutBtn").addEventListener(
  "click",
  openCheckout
);

$("#closeCheckoutBtn").addEventListener(
  "click",
  closeCheckout
);


checkoutModal.addEventListener("click", event => {

  if (event.target === checkoutModal) {

    closeCheckout();

  }

});


// ========================================
// MOBILE MENU
// ========================================

$("#mobileMenuBtn").addEventListener("click", () => {

  $(".main-nav").classList.toggle("show");

});


document.querySelectorAll(".main-nav a")
  .forEach(link => {

    link.addEventListener("click", () => {

      $(".main-nav").classList.remove("show");

    });

  });


// ========================================
// CLOSE POPUPS USING ESCAPE KEY
// ========================================

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeCart();

    closeCheckout();

  }

});


// ========================================
// PLACE ORDER
// ========================================

$("#orderForm").addEventListener("submit", event => {

  event.preventDefault();

  if (!cart.length) return;

  const form = new FormData(event.currentTarget);

  const name = String(
    form.get("customerName")
  ).trim();

  const phone = String(
    form.get("customerPhone")
  ).trim();

  const address = String(
    form.get("customerAddress")
  ).trim();


  // PHONE NUMBER VALIDATION

  if (!/^[6-9]\d{9}$/.test(phone)) {

    showToast(
      "Enter a valid 10-digit Indian mobile number"
    );

    return;

  }


  // CALCULATE FINAL AMOUNT

  const totals = cartTotals();


  // GENERATE ORDER ID

  const orderId =
    "FH" + Date.now().toString().slice(-7);


  // CREATE ORDER SUMMARY

  const itemSummary = cart.map(item => {

    return `${
      foodItems.find(food => food.id === item.id).name
    } × ${item.quantity}`;

  }).join("<br>");


  // DISPLAY ORDER CONFIRMATION

  $("#successMessage").textContent =
    `Thank you, ${name}! Your demo order has been recorded on this page.`;


  $("#successOrder").innerHTML = `

    <strong>Order ID: ${orderId}</strong>

    <br>

    ${itemSummary}

    <br>

    <strong>Total: ${money(totals.total)}</strong>

    <br>

    <span>Delivery to: ${address}</span>

  `;


  // CLEAR CART AFTER ORDER

  cart = [];

  saveCart();

  renderCart();

  event.currentTarget.reset();

  closeCheckout();


  // SHOW SUCCESS POPUP

  $("#successModal").classList.remove("hidden");

});


// ========================================
// DONE BUTTON
// ========================================

$("#doneBtn").addEventListener("click", () => {

  $("#successModal").classList.add("hidden");

  document.body.style.overflow = "";

  $("#menu").scrollIntoView({
    behavior: "smooth"
  });

});


// ========================================
// AUTOMATIC COPYRIGHT YEAR
// ========================================

$("#year").textContent =
  new Date().getFullYear();


// ========================================
// INITIALIZE WEBSITE
// ========================================

renderFoods();

renderCart();