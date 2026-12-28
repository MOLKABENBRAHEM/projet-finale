
/* ==========================================
   PIZZA PETE'S — MENU + CART + FAVORITES
========================================== */

let products = []; // PostgreSQL remains the only product source.
let catalogLoaded = false;

const tr = value => typeof window.pizzaTranslate === "function" ? window.pizzaTranslate(value) : value;
const API_BASE = window.PIZZA_API_BASE_URL || "http://localhost:8080/api";
const catalogCategories = {
    pizza: "pizzas", pizzas: "pizzas", drink: "drinks", drinks: "drinks",
    extra: "extras", extras: "extras", dessert: "desserts", desserts: "desserts",
    offer: "offers", offers: "offers"
};

function setCatalogStatus(message) {
    const status = document.getElementById("catalogStatus");
    if (!status) return;
    status.textContent = message || "";
    status.hidden = !message;
}

async function loadBackendCatalog() {
    setCatalogStatus(tr("Loading menu items from the database…"));
    try {
        const response = await fetch(`${API_BASE}/catalog`);
        if (!response.ok) {
            setCatalogStatus(tr("The menu server returned an error. Start the IntelliJ backend on port 8080."));
            return;
        }
        const catalog = await response.json();
        catalogLoaded = true;
        if (!Array.isArray(catalog) || !catalog.length) {
            products = [];
            displayProducts();
            setCatalogStatus(tr("The PostgreSQL menu is empty. Restart the IntelliJ backend to seed the menu."));
            return;
        }
        products = catalog.map(item => ({
            id: Number(item.id), name: item.name, description: item.description,
            category: catalogCategories[String(item.category || "").trim().toLowerCase()],
            price: Number(item.price), image: item.imageUrl
        })).filter(item => Number.isFinite(item.id) && categoryContainers[item.category]);
        if (!products.length) {
            displayProducts();
            setCatalogStatus(tr("The database menu items have unsupported categories."));
            return;
        }
        setCatalogStatus("");
        displayProducts();
        updateCart();
    } catch (error) {
        console.warn("Backend catalog unavailable.", error);
        setCatalogStatus(tr("Could not reach the menu database. Start the IntelliJ backend on port 8080 and make sure PostgreSQL is running."));
    }
}

function requestDeliveryDetails() {
    return new Promise(resolve => {
        const modal = document.createElement("div");
        modal.className = "checkout-details-overlay";
        modal.innerHTML = `
            <section class="checkout-details-dialog" role="dialog" aria-modal="true" aria-labelledby="checkoutDetailsTitle">
                <button class="checkout-details-close" type="button" aria-label="${tr("Close")}">×</button>
                <span class="checkout-details-eyebrow">${tr("FINAL STEP")}</span>
                <h2 id="checkoutDetailsTitle">${tr("Delivery details")}</h2>
                <p class="checkout-details-intro">${tr("Tell us where to deliver your order.")}</p>
                <form class="checkout-details-form">
                    <label>${tr("Delivery location")}
                        <textarea name="address" rows="2" autocomplete="street-address" placeholder="${tr("Street, building, area")}" required></textarea>
                    </label>
                    <label>${tr("Delivery phone")}
                        <input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="${tr("Phone number")}" required>
                    </label>
                    <label>${tr("Delivery notes (optional)")}
                        <input name="notes" type="text" placeholder="${tr("Apartment, floor, or helpful directions")}">
                    </label>
                    <p class="checkout-details-error" role="alert" hidden></p>
                    <div class="checkout-details-actions">
                        <button class="checkout-details-cancel" type="button">${tr("Cancel")}</button>
                        <button class="checkout-details-submit" type="submit">${tr("Confirm order")} <span>→</span></button>
                    </div>
                </form>
            </section>`;
        const form = modal.querySelector("form");
        const addressInput = form.elements.address;
        const phoneInput = form.elements.phone;
        const error = modal.querySelector(".checkout-details-error");
        let finished = false;
        const close = value => {
            if (finished) return;
            finished = true;
            document.removeEventListener("keydown", onKeyDown);
            modal.remove();
            resolve(value);
        };
        const onKeyDown = event => { if (event.key === "Escape") close(null); };
        try {
            const user = JSON.parse(localStorage.getItem("pizza-user") || "{}");
            addressInput.value = user.address || "";
            phoneInput.value = user.phone || "";
        } catch { /* The fields remain available if cached profile data is invalid. */ }
        modal.addEventListener("click", event => { if (event.target === modal) close(null); });
        modal.querySelector(".checkout-details-close").addEventListener("click", () => close(null));
        modal.querySelector(".checkout-details-cancel").addEventListener("click", () => close(null));
        form.addEventListener("submit", event => {
            event.preventDefault();
            const address = addressInput.value.trim();
            const phone = phoneInput.value.trim();
            if (!address || phone.replace(/\D/g, "").length < 6) {
                error.textContent = !address ? tr("Enter your delivery location.") : tr("Enter a valid phone number.");
                error.hidden = false;
                return;
            }
            close({ address, phone, notes: form.elements.notes.value.trim() });
        });
        document.body.appendChild(modal);
        document.addEventListener("keydown", onKeyDown);
        window.requestAnimationFrame(() => addressInput.focus());
    });
}

async function checkout() {
    if (!cart.length) return;
    const token = localStorage.getItem("pizza-token");
    if (!token) {
        window.location.assign("/auth?continue=/menu");
        return;
    }
    const details = await requestDeliveryDetails();
    if (!details) return;
    const button = document.getElementById("checkoutButton");
    if (button) { button.disabled = true; button.textContent = tr("Placing order…"); }
    try {
        const response = await fetch(`${API_BASE}/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            body: JSON.stringify({
                deliveryAddress: details.address,
                deliveryPhone: details.phone,
                deliveryInstructions: details.notes || null,
                items: cart.map(item => ({ catalogId: Number.isFinite(Number(item.id)) ? Number(item.id) : null, name: item.name, quantity: item.quantity, unitPrice: item.price }))
            })
        });
        const result = await response.json().catch(() => ({}));
        if (response.status === 401) {
            localStorage.removeItem("pizza-token");
            localStorage.removeItem("pizza-user");
            window.location.assign("/auth?continue=/menu");
            return;
        }
        if (!response.ok) throw new Error(result.message || tr("Order could not be placed."));
        cart = []; saveCart(); updateCart(); closeCart();
        window.location.assign("/account?order=" + result.id);
    } catch (error) {
        showNotice(error.message || tr("Order could not be placed."));
    } finally {
        if (button) { button.disabled = false; button.innerHTML = `${tr("CONTINUER MA COMMANDE")} <span>→</span>`; }
    }
}
/* ==========================================
   CONFIGURATION
========================================== */

const STORAGE_CART = "pizzaCart";
const STORAGE_FAVORITES = "pizzaFavorites";

const categoryContainers = {
    pizzas: "pizzaProducts",
    drinks: "drinkProducts",
    extras: "extraProducts",
    desserts: "dessertProducts",
    offers: "offerProducts"
};

let cart = loadStorage(STORAGE_CART, []);
let favorites = loadStorage(STORAGE_FAVORITES, []);

let activeCategory = "all";
let searchValue = "";
let favoritesOnly = false;
let noticeTimer = null;

/* ==========================================
   STORAGE
========================================== */

function loadStorage(key, fallback) {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return Array.isArray(value) ? value : fallback;
    } catch (error) {
        console.warn("Données locales invalides :", key);
        return fallback;
    }
}

function saveCart() {
    localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
}

function saveFavorites() {
    localStorage.setItem(STORAGE_FAVORITES, JSON.stringify(favorites));
}

/* ==========================================
   PRODUCT CARDS
========================================== */

function createProductCard(product) {
    const article = document.createElement("article");

    article.className = "product-card";
    article.dataset.category = product.category;
    article.dataset.name = product.name.toLowerCase();
    article.dataset.id = product.id;

    // IMAGE
    const imageBox = document.createElement("div");
    imageBox.className = "product-image";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = tr(product.name);
    image.loading = "lazy";

    image.addEventListener("error", () => {
        imageBox.classList.add("image-missing");
        image.alt = tr("Image indisponible : ") + tr(product.name);
        image.removeAttribute("src");
        console.error("Image introuvable :", product.image);
    });

    // FAVORITE BUTTON
    const favoriteButton = document.createElement("button");
    favoriteButton.className = "favorite-btn";
    favoriteButton.type = "button";

    updateFavoriteButton(favoriteButton, product.id);

    favoriteButton.addEventListener("click", () => {
        toggleFavorite(product.id);
    });

    imageBox.append(image, favoriteButton);

    // CONTENT
    const content = document.createElement("div");
    content.className = "product-content";

    const title = document.createElement("h3");
    title.textContent = tr(product.name);
    article.dataset.name = tr(product.name).toLowerCase();

    const description = document.createElement("p");
    description.textContent = tr(product.description);

    // PRICE AND ADD BUTTON
    const bottom = document.createElement("div");
    bottom.className = "product-bottom";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = product.price + " DT";

    const addButton = document.createElement("button");
    addButton.className = "add-btn";
    addButton.type = "button";
    addButton.textContent = "+";

    addButton.setAttribute(
        "aria-label",
        tr("Ajouter ") + tr(product.name) + tr(" au panier")
    );

    addButton.addEventListener("click", () => {
        addToCart(product.id);
    });

    bottom.append(price, addButton);
    content.append(title, description, bottom);
    article.append(imageBox, content);

    return article;
}

/* ==========================================
   FAVORITE BUTTON
========================================== */

function updateFavoriteButton(button, productId) {
    const isFavorite = favorites.includes(productId);

    button.textContent = isFavorite ? "♥" : "♡";
    button.classList.toggle("is-favorite", isFavorite);

    button.setAttribute(
        "aria-label",
        tr(isFavorite ? "Retirer des favoris" : "Ajouter aux favoris")
    );
}

/* ==========================================
   DISPLAY PRODUCTS
========================================== */

function displayProducts() {
    Object.values(categoryContainers).forEach(id => {
        const container = document.getElementById(id);
        if (container) container.innerHTML = "";
    });

    products.forEach(product => {
        const containerId = categoryContainers[product.category];
        const container = document.getElementById(containerId);

        if (container) {
            container.appendChild(createProductCard(product));
        }
    });

    applyFilters();
}

/* ==========================================
   FAVORITES
========================================== */

function toggleFavorite(productId) {
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
        showNotice("Produit retiré des favoris");
    } else {
        favorites.push(productId);
        showNotice("Ajouté à vos favoris !");
    }

    saveFavorites();
    updateFavoriteCount();

    document.querySelectorAll(".favorite-btn").forEach(button => {
        const card = button.closest(".product-card");

        if (card && card.dataset.id === productId) {
            updateFavoriteButton(button, productId);
        }
    });

    if (favoritesOnly) {
        applyFilters();
    }
}

function updateFavoriteCount() {
    const element = document.getElementById("favoriteCount");

    if (element) {
        element.textContent = favorites.length;
    }
}

function toggleFavoritesView() {
    favoritesOnly = !favoritesOnly;

    const button = document.getElementById("favoritesToggle");

    if (button) {
        button.classList.toggle("selected", favoritesOnly);

        const label = button.querySelector("span");

        if (label) {
            label.textContent = favoritesOnly
                ? tr("Tous les produits")
                : tr("Favoris");
        }
    }

    applyFilters();

    document.getElementById("menu-content")?.scrollIntoView({
        behavior: "smooth"
    });
}

/* ==========================================
   CART
========================================== */

function addToCart(productId) {
    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    showNotice(tr(product.name) + tr(" ajouté au panier !"));
}

function changeQuantity(productId, amount) {
    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== productId);
    }

    saveCart();
    updateCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);

    saveCart();
    updateCart();

    showNotice("Produit supprimé du panier");
}

function clearCart() {
    if (cart.length === 0) return;

    cart = [];

    saveCart();
    updateCart();

    showNotice(tr("Votre panier est vide"));
}

function getCartQuantity() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
    return cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
}

/* ==========================================
   UPDATE CART
========================================== */

function updateCart() {
    const count = getCartQuantity();
    const total = getCartTotal();

    const countElement = document.getElementById("cartCount");
    const subtotalElement = document.getElementById("cartSubtotal");
    const totalElement = document.getElementById("cartTotal");
    const cartItems = document.getElementById("cartItems");

    if (countElement) {
        countElement.textContent = count;
    }

    if (subtotalElement) {
        subtotalElement.textContent = total.toFixed(2) + " DT";
    }

    if (totalElement) {
        totalElement.textContent = total.toFixed(2) + " DT";
    }

    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <span>🍕</span>
                <h3>${tr("Votre panier est vide")}</h3>
                <p>${tr("Ajoutez vos créations préférées !")}</p>
            </div>
        `;
        return;
    }

    cart.forEach(item => {
        const row = document.createElement("article");
        row.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        image.addEventListener("error", () => {
            image.style.visibility = "hidden";
        });

        const details = document.createElement("div");
        details.className = "cart-item-details";

        const name = document.createElement("h3");
        name.textContent = tr(item.name);

        const price = document.createElement("p");
        price.textContent = item.price + " DT / " + tr("unité");

        const quantity = document.createElement("div");
        quantity.className = "quantity-control";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "−";
        minus.setAttribute("aria-label", tr("Diminuer la quantité"));

        const number = document.createElement("span");
        number.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.setAttribute("aria-label", tr("Augmenter la quantité"));

        minus.addEventListener("click", () => {
            changeQuantity(item.id, -1);
        });

        plus.addEventListener("click", () => {
            changeQuantity(item.id, 1);
        });

        quantity.append(minus, number, plus);

        const lineTotal = document.createElement("strong");
        lineTotal.className = "cart-item-total";
        lineTotal.textContent =
            (item.price * item.quantity).toFixed(2) + " DT";

        details.append(name, price, quantity);
        row.append(image, details, lineTotal);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-cart-item";
        remove.textContent = "×";

        remove.setAttribute(
            "aria-label",
            tr("Remove") + " " + tr(item.name)
        );

        remove.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        row.appendChild(remove);
        cartItems.appendChild(row);
    });
}

/* ==========================================
   CART DRAWER
========================================== */

function openCart() {
    document.getElementById("cartDrawer")?.classList.add("open");
    document.getElementById("cartOverlay")?.classList.add("show");

    document.getElementById("cartDrawer")?.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add("cart-open");
}

function closeCart() {
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("cartOverlay")?.classList.remove("show");

    document.getElementById("cartDrawer")?.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove("cart-open");
}

/* ==========================================
   NOTICE
========================================== */

function showNotice(message) {
    const notice = document.getElementById("cartNotice");

    if (!notice) return;

    notice.textContent = "✦ " + tr(message);
    notice.classList.add("show");

    clearTimeout(noticeTimer);

    noticeTimer = setTimeout(() => {
        notice.classList.remove("show");
    }, 2300);
}

/* ==========================================
   FILTERS AND SEARCH
========================================== */

function applyFilters() {
    let visibleCount = 0;

    document.querySelectorAll(".product-card").forEach(card => {
        const categoryMatch =
            activeCategory === "all" ||
            card.dataset.category === activeCategory;

        const name = card.dataset.name || "";

        const description =
            card.querySelector(".product-content p")
                ?.textContent.toLowerCase() || "";

        const searchMatch =
            name.includes(searchValue) ||
            description.includes(searchValue);

        const favoriteMatch =
            !favoritesOnly ||
            favorites.includes(card.dataset.id);

        const visible =
            categoryMatch && searchMatch && favoriteMatch;

        card.hidden = !visible;

        if (visible) {
            visibleCount++;
        }
    });

    document.querySelectorAll(".category-section").forEach(section => {
        const hasProducts = [
            ...section.querySelectorAll(".product-card")
        ].some(card => !card.hidden);

        section.hidden = !hasProducts;
    });

    const noResults = document.getElementById("noResults");

    if (noResults) {
        noResults.hidden = !catalogLoaded || products.length === 0 || visibleCount > 0;
    }
}

function activateFilters() {
    document.querySelectorAll(".filter-btn").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll(".filter-btn").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            activeCategory = button.dataset.filter;

            applyFilters();
        });
    });
}

function activateSearch() {
    const input = document.getElementById("menuSearch");

    if (!input) return;

    input.addEventListener("input", () => {
        searchValue = input.value.toLowerCase().trim();

        applyFilters();
    });
}

/* ==========================================
   CROSS-PAGE SYNCHRONIZATION
========================================== */

window.addEventListener("storage", event => {
    if (event.key === STORAGE_CART) {
        cart = loadStorage(STORAGE_CART, []);
        updateCart();
    }

    if (event.key === STORAGE_FAVORITES) {
        favorites = loadStorage(STORAGE_FAVORITES, []);

        updateFavoriteCount();

        document.querySelectorAll(".favorite-btn").forEach(button => {
            const card = button.closest(".product-card");

            if (card) {
                updateFavoriteButton(button, card.dataset.id);
            }
        });

        applyFilters();
    }
});

/* ==========================================
   GOLDEN PARTICLES
========================================== */

function createGoldenParticles() {
    if (document.querySelector(".menu-page .golden-particles")) {
        return;
    }

    const menuPage = document.querySelector(".menu-page");

    if (!menuPage) return;

    const layer = document.createElement("div");
    layer.className = "golden-particles";
    layer.setAttribute("aria-hidden", "true");

    menuPage.appendChild(layer);

    for (let i = 0; i < 32; i++) {
        const particle = document.createElement("span");

        particle.className = "golden-particle";

        particle.style.setProperty(
            "--particle-left",
            `${Math.random() * 100}%`
        );

        particle.style.setProperty(
            "--particle-size",
            `${2 + Math.random() * 4}px`
        );

        particle.style.setProperty(
            "--particle-duration",
            `${7 + Math.random() * 12}s`
        );

        particle.style.setProperty(
            "--particle-delay",
            `${-Math.random() * 18}s`
        );

        particle.style.setProperty(
            "--particle-drift",
            `${Math.random() * 140 - 70}px`
        );

        layer.appendChild(particle);
    }
}

/* ==========================================
   INITIALIZATION
========================================== */

function initMenu() {
    window.initPizzaMenu = initMenu;

    const menuPage = document.querySelector(".menu-page");

    if (!menuPage) return;

    if (menuPage.dataset.pizzaMenuInitialized === "true") {
        return;
    }

    menuPage.dataset.pizzaMenuInitialized = "true";

    displayProducts();
    loadBackendCatalog();
    activateFilters();
    activateSearch();

    updateCart();
    updateFavoriteCount();

    document.getElementById("openCart")?.addEventListener(
        "click",
        openCart
    );

    document.getElementById("closeCart")?.addEventListener(
        "click",
        closeCart
    );

    document.getElementById("cartOverlay")?.addEventListener(
        "click",
        closeCart
    );

    document.getElementById("clearCart")?.addEventListener(
        "click",
        clearCart
    );

    document.getElementById("checkoutButton")?.addEventListener("click", checkout);

    document.getElementById("favoritesToggle")?.addEventListener(
        "click",
        toggleFavoritesView
    );

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeCart();
        }
    });

    window.addEventListener("pizza-language-change", () => {
        displayProducts();
        updateCart();
        document.querySelectorAll(".favorite-btn").forEach(button => {
            const card = button.closest(".product-card");
            if (card) updateFavoriteButton(button, card.dataset.id);
        });
    });

    createGoldenParticles();

    console.log(
        "Pizza Pete's : menu, panier et favoris activés."
    );
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMenu);
} else {
    initMenu();
}

