
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("show");
});

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("show");
    });
});

// MENU FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");
const searchInput = document.getElementById("menuSearch");

let selectedCategory = "all";

function filterMenu() {
    const searchText = searchInput.value.toLowerCase();

    foodCards.forEach(card => {
        const category = card.dataset.category;
        const name = card.querySelector("h3").textContent.toLowerCase();

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const matchesSearch = name.includes(searchText);

        card.style.display =
            matchesCategory && matchesSearch ? "block" : "none";
    });
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");
        selectedCategory = button.dataset.filter;

        filterMenu();
    });
});

searchInput.addEventListener("input", filterMenu);

// SHOPPING CART DEMO
let cart = [];

const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

document.getElementById("openCart").addEventListener("click", () => {
    cartPanel.classList.add("open");
});

document.getElementById("closeCart").addEventListener("click", () => {
    cartPanel.classList.remove("open");
});

document.querySelectorAll(".add-cart").forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".food-card");

        const name = card.querySelector("h3").textContent;
        const price = Number(card.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name,
                price,
                quantity: 1
            });
        }

        updateCart();
    });
});

function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <strong>${item.name}</strong><br>
                ₦${item.price.toLocaleString()} × ${item.quantity}
            </div>

            <div>
                <button onclick="changeQuantity(${index}, -1)">−</button>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    cartTotal.textContent = "Total: ₦" + total.toLocaleString();
    cartCount.textContent = count;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// DEMO CHECKOUT
document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    alert("This is a website demo. Real checkout will be configured for the restaurant client.");

});

// CONTACT FORM DEMO
document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();

    alert("Thank you for your message! This is a demo form.");

    event.target.reset();
});
