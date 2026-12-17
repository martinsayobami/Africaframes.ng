let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cart-count");
updateCartCount();

document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);

        const item = cart.find(p => p.name === name);

        if (item) {
            item.qty++;
        } else {
            cart.push({ name, price, qty: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        alert("Added to cart");
    });
});

function updateCartCount() {
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
    }
}

/* CART PAGE */
const cartTable = document.getElementById("cart-items");
const grandTotalEl = document.getElementById("grand-total");

if (cartTable) {
    let grandTotal = 0;

    cart.forEach(item => {
        const total = item.price * item.qty;
        grandTotal += total;

        cartTable.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.price.toLocaleString()}</td>
                <td>${item.qty}</td>
                <td>${total.toLocaleString()}</td>
            </tr>
        `;
    });

    grandTotalEl.textContent = grandTotal.toLocaleString();
}

/* WHATSAPP CHECKOUT */
function checkoutWhatsApp() {
    let message = "Hello Africa Frames, I want to order:%0A%0A";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        message += `${item.name} x${item.qty} - ₦${item.price * item.qty}%0A`;
    });

    message += `%0AGrand Total: ₦${total}`;

    const phone = "=2349131692897"; // whatsapp numberr
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}
function addCustomizedFrame() {
    const size = document.getElementById("size").value;
    const color = document.getElementById("color").value;
    const qty = Number(document.getElementById("qty").value);
    const notes = document.getElementById("notes").value;

    let basePrice = 15000;

    if (size === "A3") basePrice += 5000;
    if (size === "A2") basePrice += 10000;

    const item = {
        name: "Custom Photo Frame",
        options: `Size: ${size}, Color: ${color}${notes ? ", Notes: " + notes : ""}`,
        price: basePrice,
        qty: qty
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Customized frame added to cart");
    updateCartCount();
}
