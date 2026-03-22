document.addEventListener("DOMContentLoaded", function() {
    const header = `
    <nav class="navbar">
        <h1>ShopEase</h1>
        <input type="text" id="searchInput" placeholder="Search products...">
        <div>
          <a href="index.html">Home</a>
          <a href="product.html">Products</a>
          <a href="cart.html">Cart (<span id="cartCount">0</span>)</a>
          <a href="offers.html">Offers</a>
          <a href="contact.html">Contact</a>
        </div>
    </nav
    `;
    const footer = `
    <footer class="footer">
        <p>&copy; 2024 ShopEase. All rights reserved.</p>
        <div>
          <a href="#">Privacy Policy</a> | 
          <a href="#">Terms of Service</a> | 
          <a href="#">Contact Us</a>
        </div>`;
    document.getElementById("header").innerHTML = header;
    document.getElementById("footer").innerHTML = footer;
    if (typeof updateCartCount === "function") {
      updateCartCount();
    }
    const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    const searchValue = this.value.toLowerCase();

    const container =
      document.getElementById("productsContainer") ||
      document.getElementById("featuredProducts");

    if (!container) return;

    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(searchValue) ||
      p.desc.toLowerCase().includes(searchValue)
    );

    container.innerHTML = "";

    filtered.forEach(product => {
      container.innerHTML += `
        <div class="card">
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>${product.desc}</p>
          <p>₹${product.price}</p>
          <button onclick="viewProduct(${product.id})">View</button>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      `;
    });
  });
}
});