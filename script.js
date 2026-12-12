const products = [
    {
        id: 1,
        name: "Smart Watch",
        price: 1200,
        emoji: "⌚️"
    },
    {
        id: 2,
        name: "Headphone",
        price: 850,
        emoji: "🎧"
    },
    {
        id: 3,
        name: "Mobile Cover",
        price: 250,
        emoji: "📱"
    },
    {
        id: 4,
        name: "Sunglasses",
        price: 500,
        emoji: "🕶️"
    }
];

let cart = [];

function showProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(product => 
        <div class="product">
            <div style="font-size:45px">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>৳${product.price}</p>
            <button onclick="addToCart(${product.id})">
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

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    document.getElementById("total").innerText = total;
}

showProducts();
