const products = [
    { id: 1, name: "Smart Watch", price: 1200, emoji: "⌚️" },
    { id: 2, name: "Headphone", price: 850, emoji: "🎧" },
    { id: 3, name: "Mobile Cover", price: 250, emoji: "📱" },
    { id: 4, name: "Sunglasses", price: 500, emoji: "🕶️" }
];

let cart = [];

function showProducts() {
    const container = document.getElementById("products");

    if (!container) {
        console.error("Products container not found!");
        return;
    }

    container.innerHTML = products.map(product => 
        <div class="product">
            <div style="font-size:45px">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>দাম: ৳${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    ).join("");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);

    if (!product) return;

    cart.push(product);
    updateCart();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;

    const total = cart.reduce((sum, p) => sum + p.price, 0);

    document.getElementById("total").innerText = total;

    document.getElementById("cart-items").innerHTML =
        cart.map(p => <p>${p.name} - ৳${p.price}</p>).join("");
}

document.getElementById("order-form").addEventListener("submit", function(e) {
    e.preventDefault();

    if (cart.length === 0) {
        alert("প্রথমে একটি প্রোডাক্ট কার্টে যোগ করুন!");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const total = cart.reduce((sum, p) => sum + p.price, 0);

    document.getElementById("message").innerText =
        "ধন্যবাদ " + name + "! আপনার ডেমো অর্ডার সম্পন্ন হয়েছে। মোট ৳" + total;

    cart = [];
    updateCart();
    this.reset();
});
