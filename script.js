const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        rating: 4.7,
        emoji: "🎧",
        desc: "Comfortable wireless headphones with rich sound, clear calls and long battery life.",
        badge: "BESTSELLER"
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "Electronics",
        price: 3299,
        rating: 4.6,
        emoji: "⌚",
        desc: "A modern smartwatch with activity tracking, notifications and a bright display.",
        badge: "NEW"
    },
    {
        id: 3,
        name: "Running Sneakers",
        category: "Fashion",
        price: 1899,
        rating: 4.5,
        emoji: "👟",
        desc: "Lightweight everyday running sneakers designed for comfort and flexible movement.",
        badge: "SALE"
    },
    {
        id: 4,
        name: "Classic Hoodie",
        category: "Fashion",
        price: 1299,
        rating: 4.4,
        emoji: "🧥",
        desc: "Soft, comfortable hoodie for everyday wear with a clean classic design.",
        badge: ""
    },
    {
        id: 5,
        name: "Table Lamp",
        category: "Home",
        price: 899,
        rating: 4.3,
        emoji: "💡",
        desc: "Minimal table lamp that adds warm, practical lighting to your room or desk.",
        badge: ""
    },
    {
        id: 6,
        name: "Coffee Maker",
        category: "Home",
        price: 2199,
        rating: 4.6,
        emoji: "☕",
        desc: "Compact coffee maker for quick and convenient coffee at home.",
        badge: "POPULAR"
    },
    {
        id: 7,
        name: "Skincare Kit",
        category: "Beauty",
        price: 999,
        rating: 4.5,
        emoji: "🧴",
        desc: "Daily skincare essentials packed together for a simple personal-care routine.",
        badge: ""
    },
    {
        id: 8,
        name: "Fresh Grocery Box",
        category: "Grocery",
        price: 699,
        rating: 4.8,
        emoji: "🥦",
        desc: "A convenient selection of everyday grocery essentials for your kitchen.",
        badge: "FRESH"
    }
];

let cart = JSON.parse(
    localStorage.getItem("shoppingCart") || "[]"
);

let currentCategory = "All";

function money(n) {
    return "₹" + n.toLocaleString("en-IN");
}

function save() {
    localStorage.setItem(
        "shoppingCart",
        JSON.stringify(cart)
    );

    updateCartCount();
}

function updateCartCount() {
    document.getElementById("cartCount").textContent =
        cart.reduce((sum, item) => sum + item.qty, 0);
}

function filterCategory(category) {
    currentCategory = category;

    renderProducts();

    document
        .getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });
}

function renderProducts() {
    const q = document
        .getElementById("search")
        .value
        .toLowerCase();

    let list = products.filter(
        p =>
            (currentCategory === "All" ||
                p.category === currentCategory) &&
            (
                p.name.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q)
            )
    );

    const sort = document.getElementById("sort").value;

    if (sort === "low") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    if (sort === "rating") {
        list.sort((a, b) => b.rating - a.rating);
    }

    document.getElementById("productsGrid").innerHTML =
        list.length
            ? list
                  .map(
                      p => `
                        <article
                            class="product-card"
                            onclick="openProduct(${p.id})"
                        >
                            <div class="product-img">
                                ${
                                    p.badge
                                        ? `<span class="badge">${p.badge}</span>`
                                        : ""
                                }

                                ${p.emoji}
                            </div>

                            <div class="product-info">
                                <h3>${p.name}</h3>

                                <div class="rating">
                                    ★ ${p.rating} · ${p.category}
                                </div>

                                <div class="price">
                                    <b>${money(p.price)}</b>

                                    <button
                                        class="add"
                                        onclick="event.stopPropagation(); addToCart(${p.id})"
                                    >
                                        Add +
                                    </button>
                                </div>
                            </div>
                        </article>
                    `
                  )
                  .join("")
            : `
                <div
                    class="empty"
                    style="grid-column:1/-1"
                >
                    No products found. Try another search.
                </div>
            `;
}

function openProduct(id) {
    const p = products.find(
        x => x.id === id
    );

    document.getElementById("modalContent").innerHTML = `
        <div class="detail">

            <div class="detail-img">
                ${p.emoji}
            </div>

            <div>
                <p class="eyebrow">
                    ${p.category}
                </p>

                <h2>${p.name}</h2>

                <div class="rating">
                    ★ ${p.rating} / 5
                </div>

                <p>${p.desc}</p>

                <div class="big-price">
                    ${money(p.price)}
                </div>

                <button
                    class="primary-btn"
                    onclick="addToCart(${p.id}); closeModal(); openCart()"
                >
                    Add to Cart
                </button>
            </div>

        </div>
    `;

    document
        .getElementById("productModal")
        .classList.add("show");
}

function closeModal() {
    document
        .getElementById("productModal")
        .classList.remove("show");
}

function addToCart(id) {
    const item = cart.find(
        x => x.id === id
    );

    if (item) {
        item.qty++;
    } else {
        cart.push({
            id,
            qty: 1
        });
    }

    save();
    renderCart();
}

function changeQty(id, d) {
    const item = cart.find(
        x => x.id === id
    );

    if (!item) {
        return;
    }

    item.qty += d;

    if (item.qty <= 0) {
        cart = cart.filter(
            x => x.id !== id
        );
    }

    save();
    renderCart();
}

function renderCart() {
    const el = document.getElementById("cartItems");

    if (!cart.length) {
        el.innerHTML = `
            <div class="empty">
                Your cart is empty.
                <br>
                Add products to get started.
            </div>
        `;
    } else {
        el.innerHTML = cart
            .map(item => {
                const p = products.find(
                    x => x.id === item.id
                );

                return `
                    <div class="cart-item">

                        <div class="mini-img">
                            ${p.emoji}
                        </div>

                        <div>
                            <h4>${p.name}</h4>

                            <small>
                                ${money(p.price)}
                            </small>

                            <div class="qty">

                                <button
                                    onclick="changeQty(${p.id}, -1)"
                                >
                                    −
                                </button>

                                <span>
                                    ${item.qty}
                                </span>

                                <button
                                    onclick="changeQty(${p.id}, 1)"
                                >
                                    +
                                </button>

                            </div>
                        </div>

                        <b>
                            ${money(
                                p.price * item.qty
                            )}
                        </b>

                    </div>
                `;
            })
            .join("");
    }

    document.getElementById("cartTotal").textContent =
        money(total());
}

function total() {
    return cart.reduce(
        (sum, item) => {
            const product = products.find(
                p => p.id === item.id
            );

            return (
                sum +
                product.price * item.qty
            );
        },
        0
    );
}

function openCart() {
    renderCart();

    document
        .getElementById("cartPanel")
        .classList.add("open");

    document
        .getElementById("overlay")
        .classList.add("show");
}

function closeCart() {
    document
        .getElementById("cartPanel")
        .classList.remove("open");

    document
        .getElementById("overlay")
        .classList.remove("show");
}

function openCheckout() {
    if (!cart.length) {
        alert("Your cart is empty.");
        return;
    }

    closeCart();

    document.getElementById("checkoutTotal").textContent =
        money(total());

    document
        .getElementById("checkoutModal")
        .classList.add("show");
}

function closeCheckout() {
    document
        .getElementById("checkoutModal")
        .classList.remove("show");
}

function placeOrder(e) {
    e.preventDefault();

    let subtotal = total();

    let coupon = document
        .getElementById("coupon")
        .value
        .trim()
        .toUpperCase();

    let discount =
        coupon === "WELCOME20"
            ? Math.round(subtotal * 0.2)
            : 0;

    let final = subtotal - discount;

    const order =
        "SM" +
        Date.now()
            .toString()
            .slice(-7);

    document.getElementById("orderMessage").innerHTML = `
        Order <b>${order}</b> has been placed successfully.
        <br>
        Total payable: <b>${money(final)}</b>
        ${
            discount
                ? " (20% coupon discount applied)"
                : ""
        }.
        <br>
        Your items will be delivered to the address provided.
    `;

    cart = [];

    save();

    e.target.reset();

    closeCheckout();

    document
        .getElementById("successModal")
        .classList.add("show");
}

function closeSuccess() {
    document
        .getElementById("successModal")
        .classList.remove("show");
}

updateCartCount();
renderProducts();