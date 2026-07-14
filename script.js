let cart = [];

function addToCart(product, price) {
  cart.push({ product, price });
  alert(product + " added to cart!");
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ✅ Replace your old loadCart() with this grouped version
function loadCart() {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartList = document.getElementById("cart-items");
  let total = 0;
  cartList.innerHTML = "";

  // Group items by product
  let grouped = {};
  cart.forEach(item => {
    if (grouped[item.product]) {
      grouped[item.product].quantity += 1;
      grouped[item.product].totalPrice += item.price;
    } else {
      grouped[item.product] = { quantity: 1, totalPrice: item.price };
    }
    total += item.price;
  });

  // Display grouped items
  for (let product in grouped) {
    let li = document.createElement("li");
    li.textContent = `${grouped[product].quantity} × ${product} - K${grouped[product].totalPrice}`;
    cartList.appendChild(li);
  }

  document.getElementById("total").textContent = "Total: K" + total;
}

function checkout() {
  alert("Thank you for your purchase!");
  cart = [];
  localStorage.removeItem("cart");
  loadCart();
}

// Attach event listeners to Add to Cart buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.getAttribute('data-name');
    const price = parseFloat(button.getAttribute('data-price'));
    addToCart(product, price); // calls your function
  });
});

// Load cart if on cart.html
if (document.getElementById("cart-items")) {
  loadCart();
}
