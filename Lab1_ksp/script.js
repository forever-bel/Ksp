let cart = [];

const saveCartToLocalStorage = () => {
    localStorage.setItem("cart", JSON.stringify(cart));
};

const loadCartFromLocalStorage = () => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
};

const addToCart = (productName, productPrice) => {
    cart.push({ name: productName, price: productPrice });
    saveCartToLocalStorage();
    renderCart();
};

const removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCartToLocalStorage();
    renderCart();
};

const clearCart = () => {
    cart = [];
    saveCartToLocalStorage();
    renderCart();
};

const calculateTotal = () => {
    let total = 0;
    cart.forEach(item => total += item.price);
    return total;
};

const checkout = () => {
    if (cart.length === 0) {
        alert("Корзина пуста");
    } else {
        alert("Покупка прошла успешно!");
        clearCart();
    }
};

const renderCart = () => {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = item.name + " - " + item.price + " руб. <button class='remove-btn' data-index='" + index + "'>Удалить</button>";
        cartItems.appendChild(li);
    });

    cartTotal.textContent = "Итого: " + calculateTotal() + " руб.";
    removeButtons();
};

const filterProducts = (category) => {
    const products = document.querySelectorAll(".product");
    products.forEach(product => {
        if (category === "all" || product.dataset.category === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
};

// обработчики

const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const category = btn.dataset.category;
        filterProducts(category);
    });
});

const addButtons = document.querySelectorAll(".add-to-cart");
addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const name = btn.dataset.name;
        const price = Number(btn.dataset.price);
        addToCart(name, price);
    });
});

const removeButtons = () => {
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", () => removeFromCart(Number(btn.dataset.index)))
    });
};

const clearCartBtn = document.getElementById("clear-cart-btn");
if (clearCartBtn) {
    clearCartBtn.addEventListener("click", clearCart);
};

const checkoutBtn = document.getElementById("checkout-btn");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", checkout);
}

loadCartFromLocalStorage();
