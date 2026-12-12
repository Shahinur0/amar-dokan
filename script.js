const products = [
    {id: 1, name: "Smart Watch", price: 1200, emoji: "⌚️"},
    {id: 2, name: "Headphone", price: 850, emoji: "🎧"},
    {id: 3, name: "Mobile Cover", price: 250, emoji: "📱"},
    {id: 4, name: "Sunglasses", price: 500, emoji: "🕶️"}
];

let cart = [];

function showProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(p => 
        <div class="product">
            <div style="font-size:45px">${p.emoji}</div>
            <h3>${p.name}</h3>
            <p>৳${p.price}</p>
            <button onclick="addToCart(${p.id})">
                Add to Cart
            </button>
        </div>
    ).join("");
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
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
        alert("প্রথমে কিছু প্রোডাক্ট কার্টে যোগ করুন!");
        return;
    }

    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const address = document.getElementById("customer-address").value;

    const total = cart.reduce((sum, p) => sum + p.price, 0);

    document.getElementById("message").innerText =
        "ধন্যবাদ " + name + "! আপনার অর্ডার গ্রহণের ডেমো সম্পন্ন হয়েছে। মোট: ৳" + total;

    console.log({
        customer: name,
        phone: phone,
        address: address,
        products: cart,
        total: total
    });

    cart = [];
    updateCart();
    this.reset();
});

showProducts();
