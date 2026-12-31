
document.addEventListener("DOMContentLoaded", () => {

    // NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("show");
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => nav.classList.remove("show"));
    });

    // MENU SEARCH AND FILTER
    const cards = document.querySelectorAll(".food-card");
    const search = document.getElementById("foodSearch");
    const filters = document.querySelectorAll(".filter");
    const noResults = document.getElementById("noResults");

    let category = "all";

    function filterMenu() {
        let visible = 0;
        const term = search.value.toLowerCase();

        cards.forEach(card => {
            const matchesCategory =
                category === "all" ||
                card.dataset.category === category;

            const matchesSearch =
                card.dataset.name.toLowerCase().includes(term);

            const show = matchesCategory && matchesSearch;

            card.style.display = show ? "" : "none";

            if (show) visible++;
        });

        noResults.hidden = visible !== 0;
    }

    filters.forEach(button => {
        button.addEventListener("click", () => {
            filters.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            category = button.dataset.category;
            filterMenu();
        });
    });

    search.addEventListener("input", filterMenu);

    // SHOPPING CART
    let cart = [];

    const cartPanel = document.getElementById("cartPanel");
    const cartOverlay = document.getElementById("cartOverlay");
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartTotal = document.getElementById("cartTotal");

    const money = amount => "₦" + amount.toLocaleString("en-NG");

    function openCart() {
        cartPanel.classList.add("open");
        cartOverlay.classList.add("show");
    }

    function closeCart() {
        cartPanel.classList.remove("open");
        cartOverlay.classList.remove("show");
    }

    document.getElementById("cartToggle").addEventListener("click", openCart);
    document.getElementById("closeCart").addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    document.querySelectorAll(".add-button").forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".food-card");
            const id = button.dataset.id;
            const name = card.dataset.name;
            const priceText = card.querySelector(".food-bottom strong").textContent;
            const price = Number(priceText.replace(/[₦,]/g, ""));

            const existing = cart.find(item => item.id === id);

            if (existing) {
                existing.quantity++;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }

            updateCart();
            openCart();
        });
    });

    function changeQuantity(id, amount) {
        const item = cart.find(product => product.id === id);
        if (!item) return;

        item.quantity += amount;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }

        updateCart();
    }

    function removeItem(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }

    function updateCart() {
        cartItems.innerHTML = "";

        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        }

        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            const div = document.createElement("div");
            div.className = "cart-item";

            const details = document.createElement("div");
            const name = document.createElement("strong");
            name.textContent = item.name;

            const price = document.createElement("p");
            price.textContent = `${money(item.price)} × ${item.quantity}`;

            details.append(name, price);

            const controls = document.createElement("div");

            const minus = document.createElement("button");
            minus.textContent = "−";
            minus.addEventListener("click", () => changeQuantity(item.id, -1));

            const plus = document.createElement("button");
            plus.textContent = "+";
            plus.addEventListener("click", () => changeQuantity(item.id, 1));

            const remove = document.createElement("button");
            remove.textContent = "Remove";
            remove.addEventListener("click", () => removeItem(item.id));

            controls.append(minus, plus, remove);
            div.append(details, controls);
            cartItems.appendChild(div);
        });

        cartCount.textContent = count;
        cartSubtotal.textContent = money(total);
        cartTotal.textContent = money(total);
    }

    // WHATSAPP CHECKOUT
    document.getElementById("checkoutButton").addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const order = cart.map(item =>
            `${item.name} x ${item.quantity} = ${money(item.price * item.quantity)}`
        ).join("\n");

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity, 0
        );

        const phone = ""; // Add restaurant WhatsApp number here

        if (!phone) {
            alert("Restaurant WhatsApp number has not been configured yet.");
            return;
        }

        const message = `Hello Royal Bites! I want to place an order:\n\n${order}\n\nTotal: ${money(total)}`;

        window.open(
            `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    });

    // CONTACT FORM
    document.getElementById("contactForm").addEventListener("submit", event => {
        event.preventDefault();
        alert("Thank you! Your enquiry form is currently a demo.");
        event.target.reset();
    });

});
