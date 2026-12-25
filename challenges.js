
/* ============================================================
   Week 6 — Product Catalog + Cart
   ============================================================ */

// Product data
const products = [
  {
    name: "T-Shirt",
    price: 25,
    onSale: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop"
  },
  {
    name: "Hoodie",
    price: 60,
    onSale: false,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop"
  },
  {
    name: "Sneakers",
    price: 80,
    onSale: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
  },
  {
    name: "Cap",
    price: 15,
    onSale: false,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop"
  },
  {
    name: "Backpack",
    price: 45,
    onSale: true,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"
  },
  {
    name: "Water Bottle",
    price: 12,
    onSale: false,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop"
  }
];


/* ------------------------------------------------------------
   Task 1 — Select the elements (DOM)
   ------------------------------------------------------------ */

// Select HTML elements
const productList = document.querySelector("#product-list");
const filters     = document.querySelector("#filters");
const btnAll      = document.querySelector("#btn-all");
const btnSale     = document.querySelector("#btn-sale");
const cartCount   = document.querySelector("#cart-count");
const cartItems   = document.querySelector("#cart-items");

// Empty cart
let cart = [];


/* ------------------------------------------------------------
   Task 2 — Build product cards using .map()
   ------------------------------------------------------------ */

function productsToHTML(list) {

  // Use map to create a card for each product
  return list.map((product) => {
    return `
      <div class="card">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p class="price">$${product.price}</p>
        <button class="add-btn" data-name="${product.name}">Add to Cart 🛒</button>
      </div>
    `;
  }).join("");

}


/* ------------------------------------------------------------
   Task 3 — Filter products using .filter()
   ------------------------------------------------------------ */

filters.addEventListener("click", (event) => {

  // Check if On Sale button was clicked
  const onSaleOnly = event.target.id === "btn-sale";

  // Step 1: Filter the products
  let visible = products;

  if (onSaleOnly) {
    visible = products.filter((product) => product.onSale);
  }

  // Step 2: Display the products on the page
  productList.innerHTML = productsToHTML(visible);

  // Step 3: Highlight the selected button
  btnAll.classList.toggle("active", !onSaleOnly);
  btnSale.classList.toggle("active", onSaleOnly);

});


/* ------------------------------------------------------------
   Task 4 — Show the cart using .map()
   ------------------------------------------------------------ */

function renderCart() {

  // Show the number of items in the cart
  cartCount.textContent = cart.length;

  // Show the names of products in the cart
  cartItems.innerHTML = cart
    .map((name) => `<li>${name}</li>`)
    .join("");

}


/* ------------------------------------------------------------
   Task 5 — Add products to cart using addEventListener()
   ------------------------------------------------------------ */

productList.addEventListener("click", (event) => {

  // Step 1: Check if Add to Cart button was clicked
  if (event.target.classList.contains("add-btn")) {

    // Step 2: Get product name and add it to cart
    const productName = event.target.dataset.name;

    cart.push(productName);

    // Step 3: Update the cart display
    renderCart();

  }

});


/* ------------------------------------------------------------
   First paint — Display all products and empty cart
   ------------------------------------------------------------ */

// Show all products when the page loads
productList.innerHTML = productsToHTML(products);

// Display the empty cart
renderCart();
