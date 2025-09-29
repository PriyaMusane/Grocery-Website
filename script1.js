(function () {
      const wrap = document.getElementById('searchWrap');
      const btn = document.getElementById('searchBtn');
      const input = document.getElementById('searchInput');
      const clear = document.getElementById('clearBtn');

      function openSearch() {
        wrap.classList.add('open');
        wrap.setAttribute('aria-expanded', 'true');
        clear.classList.remove('d-none');
        // focus after a tiny delay so transition won't steal focus visuals in some browsers
        setTimeout(() => input.focus(), 80);
      }
      function closeSearch() {
        wrap.classList.remove('open');
        wrap.setAttribute('aria-expanded', 'false');
        clear.classList.add('d-none');
        input.value = '';
        btn.focus();
      }

      // Toggle on search icon click
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (wrap.classList.contains('open')) closeSearch();
        else openSearch();
      });

      // Clear/close button
      clear.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSearch();
      });

      // Close when clicking outside
      document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) closeSearch();
      });

      // Close on Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSearch();
      });

      // Optional: submit on enter (demo)
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const q = input.value.trim();
          if (q) {
            // demo behavior: log and close (replace with real search)
            console.log('Search for:', q);
            // Example: window.location.href = '/search?q=' + encodeURIComponent(q);
          }
        }
      });

      // Keep clear button visible only when open
      // (handled above but ensure state on load)
      if (!wrap.classList.contains('open')) clear.classList.add('d-none');
    })();





   const cartToggle = document.getElementById("cartToggle");
      const cartBox = document.getElementById("cart-box");
      const cartItems = document.getElementById("cart-items");
      const cartCount = document.getElementById("cartCount");
      const cartTotal = document.getElementById("cartTotal");

      let cart = [];

      // Toggle cart visibility
      cartToggle.addEventListener("click", () => {
        cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
      });

      // Add to cart functionality
      document.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", () => {
          const name = button.dataset.name;
          const price = parseFloat(button.dataset.price);

          cart.push({ name, price });
          updateCart();
        });
      });

      function updateCart() {
        cartItems.innerHTML = "";
        let total = 0;

        cart.forEach((item, index) => {
          total += item.price;
          const li = document.createElement("li");
          li.className = "list-group-item d-flex justify-content-between align-items-center";
          li.textContent = item.name + " - $" + item.price;

          // remove button
          const removeBtn = document.createElement("button");
          removeBtn.className = "btn btn-sm btn-danger";
          removeBtn.textContent = "x";
          removeBtn.onclick = () => {
            cart.splice(index, 1);
            updateCart();
          };
          li.appendChild(removeBtn);
          cartItems.appendChild(li);
        });

        cartCount.textContent = cart.length;
        cartTotal.textContent = total.toFixed(2);
      }

      (function () {
      const wrap = document.getElementById('profileWrap');
      const btn = document.getElementById('profileBtn');
      const form = document.getElementById('loginForm');

      // Toggle profile card
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        wrap.classList.toggle('open');
      });

      // Close on outside click
      document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) {
          wrap.classList.remove('open');
        }
      });

      // Close on Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') wrap.classList.remove('open');
      });

      // Handle login form submit
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        console.log("Logging in with:", user, pass); // Replace with real auth
        alert("Welcome, " + user + "!");
        wrap.classList.remove('open');
        form.reset();
      });
    })();
