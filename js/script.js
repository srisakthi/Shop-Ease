const products = [
    { id: 1, name: "Shirt", price: 500, image: "images/shirt.jpg", desc: "Cotton shirt" },
    { id: 2, name: "Shoes", price: 1200, image: "images/shoes.jpg", desc: "Running shoes" },
    { id: 3, name: "Watch", price: 1500, image: "images/watch.jpg", desc: "Stylish watch" },
    { id: 4, name: "Bag", price: 800, image: "images/bag.jpg", desc: "Travel bag" },
    { id: 5, name: "Cap", price: 300, image: "images/cap.jpg", desc: "Cool cap" },
    { id: 6, name: "Sunglasses", price: 700, image: "images/glasses.jpg", desc: "UV protection" },
    { id: 7, name: "T-Shirt", price: 400, image: "images/tshirt.jpg", desc: "Casual wear" },
    { id: 8, name: "Laptop Bag", price: 900, image: "images/laptopbag.jpg", desc: "Office bag" },
    { id: 9, name: "Headphones", price: 2000, image: "images/headphones.jpg", desc: "Noise cancelling" },
    { id: 10, name: "Mobile Cover", price: 200, image: "images/cover.jpg", desc: "Protective cover" },
    { id: 11, name: "Keyboard", price: 1500, image: "images/keyboard.jpg", desc: "Mechanical keyboard" },
    { id: 12, name: "Mouse", price: 700, image: "images/mouse.jpg", desc: "Wireless mouse" },
    { id: 13, name: "Water Bottle", price: 250, image: "images/bottle.jpg", desc: "Steel bottle" },
    { id: 14, name: "Backpack", price: 1200, image: "images/backpack.jpg", desc: "Travel backpack" },
    { id: 15, name: "Smart Watch", price: 2500, image: "images/smartwatch.jpg", desc: "Fitness tracker" }
  ];
  const homeContainer = document.getElementById("featuredProducts");
  const container = document.getElementById("productsContainer");
  if(homeContainer) {
    products.slice(0, 6).forEach(product => {
        const productCard = `
        <div class="card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <p>₹${product.price}</p>
            <button onclick="viewProduct(${product.id})">view</button>
        </div>`;
        homeContainer.innerHTML += productCard;
    });
  }
  if(container) {
    products.forEach(product => {
        const productCard = `
        <div class="card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <p>₹${product.price}</p>
            <button onclick="viewProduct(${product.id})">view</button>
            </div>`;
        container.innerHTML += productCard;
    });
  }
  function viewProduct(id) {
    const product = products.find(p => p.id === id);
         const modal = document.getElementById("productModal");
        const details = document.getElementById("modalDetails");
        details.innerHTML = `
        <div class="card">
            <h2>${product.name}</h2>
            <img src="${product.image}" alt="${product.name}">
            <p>${product.desc}</p>
            <p>₹${product.price}</p>
            <label>Qty:</label>
            <input type="number" id="qty" value="1" min="1">
    
            <br><br>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
         </div>
            `;
        modal.style.display = "flex";
  }
  function closeModal() {
    document.getElementById("productModal").style.display = "none";
  }
  window.onclick = function(e) {
    const modal = document.getElementById("productModal");
    if (e.target === modal) {
      modal.style.display = "none";
    }
  };
  function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
  
    const qty = parseInt(document.getElementById("qty").value);
  
    const existing = cart.find(item => item.id === id);
  
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id, qty });
    }
  
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  
    alert("Product added to cart!");
    closeModal();
  }
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;
  
  const cartBox = document.getElementById("cartItems");
  
  function renderCart() {
      if (!cartBox) return;
    
      cartBox.innerHTML = `
        <table border="1" width="100%" cellpadding="10">
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </table>
      `;
    
      let table = cartBox.querySelector("table");
      total = 0;
    
      cart.forEach((item, index) => {
        const product = products.find(p => p.id === item.id);
        const itemTotal = product.price * item.qty;
        total += itemTotal;
    
        table.innerHTML += `
          <tr>
            <td><img src="${product.image}" width="60"></td>
            <td>${product.name}</td>
            <td>₹${product.price}</td>
            <td>
              <input type="number" value="${item.qty}" min="1"
                onchange="updateQty(${index}, this.value)">
            </td>
            <td>₹${itemTotal}</td>
            <td>
              <button onclick="removeItem(${index})">Remove</button>
            </td>
          </tr>
        `;
      });
    
      document.getElementById("grandTotal").innerText =
        "Grand Total: ₹" + total;
    }
  
  renderCart();
  function updateQty(index, qty) {
      cart[index].qty = parseInt(qty);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    }
  
    function removeItem(index) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    }
    function updateCartCount() {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let count = cart.reduce((sum, item) => sum + item.qty, 0);
    
      const el = document.getElementById("cartCount");
          if (el) {
          el.innerText = count;
          }
    }
    updateCartCount();
  