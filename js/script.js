const vegData = [
    { name: "Potato", np: "आलु", price: 50, img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80" },

    { name: "Tomato", np: "गोलभेडा", price: 75, img: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=400&q=80" },

    { name: "Onion", np: "प्याज", price: 60, img: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=400&q=80" },

    { name: "Garlic", np: "लसुन", price: 250, img: "images/garlic.jpg" },

    { name: "Ginger", np: "अदुवा", price: 120, img: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=400&q=80" },

    { name: "Green Chili", np: "खुर्सानी", price: 140, img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=80" },

    { name: "Cauliflower", np: "काउली", price: 45, img: "images/cauliflower.webp" },

    { name: "Cabbage", np: "बन्दा", price: 35, img: "images/cabbage.avif" },

    { name: "Brinjal", np: "भन्टा", price: 55, img: "images/brinjal.webp" },
    { name: "Okra/Bhindi", np: "भिन्डी", price: 130, img: "images/okra.webp" },
    { name: "Mushroom", np: "च्याउ", price: 280, img: "images/mushroom.jpg" }
];

let count = 0;
let totalPrice = 0;
let cartItems = [];

function addToCart(name, price) {
    count++;
    totalPrice += price;
    cartItems.push(name);
    document.getElementById('cart-count').innerText = count;
    document.getElementById('cart-total').innerText = totalPrice;
}

function checkout() {
    if (count === 0) {
        alert("Please add items to your cart first!");
        return;
    }
    let deliveryFee = 150;
    let finalAmount = totalPrice + deliveryFee;
    let itemList = [...new Set(cartItems)].join(", ");

    let message = `*Fresh Mart Order*%0A-----------------------%0A*Items:* ${itemList}%0A*Subtotal:* Rs. ${totalPrice}%0A*Delivery:* Rs. 150%0A*Grand Total:* Rs. ${finalAmount}%0A-----------------------%0A*Address:* Shankernagar, Rupandehi`;

    window.open(`https://wa.me/9779847076207?text=${message}`, '_blank');
}

window.onload = function () {
    const grid = document.getElementById('essentials-grid');
    if (grid) {
        vegData.forEach(item => {
            grid.innerHTML += `
                <div class="card">
                    <div class="img-container">
                        <img src="${item.img}" alt="${item.name}" class="card-img" onerror="this.src='https://via.placeholder.com/400x300?text=${item.name}'">
                    </div>
                    <div class="content">
                        <p class="name-en">${item.name}</p>
                        <p class="name-np">${item.np}</p>
                        <div class="price">Rs. ${item.price} / kg</div>
                        <button class="add-btn" onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
                    </div>
                </div>
            `;
        });
    }
}
