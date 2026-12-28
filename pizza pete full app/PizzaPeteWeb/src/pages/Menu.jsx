
import React, { useEffect, useState } from "react";
import "../styles/menu.css";
import { LanguageSwitcher, useLanguage } from "../i18n/LanguageContext";
import { useCurrentUser } from "../hooks/useCurrentUser";

function Menu() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { t } = useLanguage();
    const user = useCurrentUser();
    const accountPath = user?.role === "ADMIN" ? "/admin" : user?.role === "DELIVERY" ? "/delivery" : "/account";
    useEffect(() => {
        window.PIZZA_API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";
        let cancelled = false;
        let script = document.getElementById("pizza-menu-script");

        const initializeMenu = () => {
            if (!cancelled && typeof window.initPizzaMenu === "function") {
                window.initPizzaMenu();
            }
        };

        const handleLoad = () => {
            if (script) {
                script.dataset.loaded = "true";
            }
            initializeMenu();
        };

        if (script) {
            if (script.dataset.loaded === "true") {
                initializeMenu();
            } else {
                script.addEventListener("load", handleLoad, { once: true });
            }
        } else {
            script = document.createElement("script");
            script.id = "pizza-menu-script";
            script.src = "/js/menu.js";
            script.onload = handleLoad;
            script.onerror = () => {
                console.error("Impossible de charger /js/menu.js");
            };
            document.body.appendChild(script);
        }

        return () => {
            cancelled = true;

            if (script) {
                script.removeEventListener("load", handleLoad);
            }
        };
    }, []);

    return (
        <div className="menu-page">

            {/* =========================
                NAVIGATION
            ========================= */}
            <header className="menu-navbar">

                <a href="/" className="brand">
                    PIZZA <span>PETE'S</span>
                </a>

                <button className="menu-mobile-toggle" type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>
                    <span></span><span></span>
                </button>

                <nav className={mobileOpen ? "mobile-open" : ""}>
                    <a href="/" onClick={() => setMobileOpen(false)}>{t("home")}</a>
                    <a href="/menu" className="active" onClick={() => setMobileOpen(false)}>{t("menu")}</a>
                    <a href="/pizza-craft" onClick={() => setMobileOpen(false)}>{t("create")}</a>
                    <a href="/#story" onClick={() => setMobileOpen(false)}>{t("story")}</a>
                    <LanguageSwitcher />
                </nav>

                <div className="menu-actions">

                    <button
                        className="nav-action favorite-nav"
                        id="favoritesToggle"
                        type="button"
                        aria-label="Afficher mes favoris"
                    >
                        ♡ <span>Favoris</span>
                        <b id="favoriteCount">0</b>
                    </button>

                    <button
                        className="nav-action cart-nav"
                        id="openCart"
                        type="button"
                        aria-label="Ouvrir le panier"
                    >
                        🛒 <span>Panier</span>
                        <b id="cartCount">0</b>
                    </button>

                    <a href={user ? accountPath : "/auth"} className="order-link">
                        {user ? t("account") : t("signIn")} <span>↗</span>
                    </a>

                </div>
            </header>

            <main>

                {/* =========================
                    HERO SECTION
                ========================= */}
                <section className="menu-hero">

                    <div className="hero-background-glow"></div>
                    <div className="hero-grid"></div>

                    {/* HERO TEXT */}
                    <div className="hero-text">

                        <span className="eyebrow">
                            ✦ L'ART DE LA PIZZA ITALIENNE
                        </span>

                        <h1>
                            TASTE<br />
                            <span>THE MAGIC.</span>
                        </h1>

                        <p>
                            Des ingrédients frais, des saveurs généreuses
                            et une passion italienne dans chaque bouchée.
                        </p>

                        <a href="#menu-content" className="hero-link">
                            DÉCOUVRIR LE MENU <span>↓</span>
                        </a>

                    </div>

                    {/* HERO PIZZA */}
                    <div className="hero-visual">

                        <div className="hero-ring ring-one"></div>
                        <div className="hero-ring ring-two"></div>
                        <div className="hero-pizza-glow"></div>

                        <img
                            src="/images/pizzas/margherita.jpg"
                            alt="Pizza Margherita"
                            className="hero-pizza"
                        />

                    </div>

                    {/* HERO TAGS */}
                    <div className="hero-tags">

                        <span className="hero-tag">
                            FRESH ✦
                        </span>

                        <span className="hero-tag">
                            ITALIAN ✦
                        </span>

                        <span className="hero-tag">
                            DELICIOUS ✦
                        </span>

                    </div>

                    {/* HERO FOOTER */}
                    <div className="hero-footer">

                        <span>MADE WITH PASSION</span>

                        <span>AUTHENTIC ITALIAN TASTE</span>

                        <span>FRESH INGREDIENTS</span>

                    </div>

                </section>

                {/* =========================
                    MENU INTRO
                ========================= */}
                <section className="menu-intro" id="menu-content">

                    <span className="eyebrow">
                        IL NOSTRO MENU
                    </span>

                    <h2>
                        DISCOVER OUR<br />
                        <span>DELICIOUS WORLD.</span>
                    </h2>

                    <p>
                        Choisissez votre prochaine expérience gourmande.
                    </p>

                </section>

                {/* =========================
                    CATEGORY NAVIGATION
                ========================= */}
                <section className="category-navigation">

                    {[
                        ["all", "TOUT"],
                        ["pizzas", "PIZZAS"],
                        ["drinks", "DRINKS"],
                        ["extras", "EXTRAS"],
                        ["desserts", "DESSERTS"],
                        ["offers", "OFFERS"]
                    ].map(([filter, label], index) => (

                        <button
                            key={filter}
                            className={`filter-btn ${
                                index === 0 ? "active" : ""
                            }`}
                            data-filter={filter}
                            type="button"
                        >
                            {label}
                        </button>

                    ))}

                </section>

                {/* =========================
                    SEARCH
                ========================= */}
                <div className="menu-search">

                    <span>⌕</span>

                    <input
                        type="search"
                        id="menuSearch"
                        placeholder="Rechercher un produit..."
                    />

                </div>

                {/* =========================
                    PRODUCT CATALOG
                ========================= */}
                <section className="menu-catalog">
                    <p id="catalogStatus" className="catalog-status" role="status" aria-live="polite" hidden></p>

                    {[
                        {
                            id: "pizzas",
                            number: "01",
                            subtitle: "OUR SIGNATURES",
                            title: "PIZZAS",
                            description: "La vera passione italiana.",
                            productId: "pizzaProducts"
                        },
                        {
                            id: "drinks",
                            number: "02",
                            subtitle: "FRESH MOMENTS",
                            title: "DRINKS",
                            description: "Une touche de fraîcheur.",
                            productId: "drinkProducts"
                        },
                        {
                            id: "extras",
                            number: "03",
                            subtitle: "EXTRA LOVE",
                            title: "EXTRAS",
                            description: "La petite touche en plus.",
                            productId: "extraProducts"
                        },
                        {
                            id: "desserts",
                            number: "04",
                            subtitle: "SWEET MOMENTS",
                            title: "DESSERTS",
                            description: "Une fin délicieusement italienne.",
                            productId: "dessertProducts"
                        },
                        {
                            id: "offers",
                            number: "05",
                            subtitle: "SPECIAL EXPERIENCES",
                            title: "OFFERS",
                            description: "Plus de plaisir à partager.",
                            productId: "offerProducts"
                        }

                    ].map((category) => (

                        <div
                            className="category-section"
                            id={`section-${category.id}`}
                            data-section={category.id}
                            key={category.id}
                        >

                            <div className="category-heading">

                                <span>
                                    {category.number} / {category.subtitle}
                                </span>

                                <h2>
                                    THE <em>{category.title}.</em>
                                </h2>

                                <p>
                                    {category.description}
                                </p>

                            </div>

                            <div
                                className="product-grid"
                                id={category.productId}
                            ></div>

                        </div>

                    ))}

                    <p
                        id="noResults"
                        className="no-results"
                        hidden
                    >
                        Aucun produit trouvé.
                    </p>

                </section>

                {/* =========================
                    MENU ENDING
                ========================= */}
                <section className="menu-ending">

                    <span>
                        YOUR ITALIAN MOMENT STARTS HERE
                    </span>

                    <h2>
                        GOOD FOOD.<br />
                        <em>GOOD MOOD.</em>
                    </h2>

                    <a href="/auth">
                        ORDER YOUR FAVORITE <span>↗</span>
                    </a>

                </section>

            </main>

            {/* =========================
                CART OVERLAY
            ========================= */}
            <div
                className="cart-overlay"
                id="cartOverlay"
            ></div>

            {/* =========================
                CART DRAWER
            ========================= */}
            <aside
                className="cart-drawer"
                id="cartDrawer"
                aria-hidden="true"
            >

                <div className="cart-header">

                    <div>

                        <span className="cart-eyebrow">
                            YOUR ITALIAN SELECTION
                        </span>

                        <h2>
                            Mon panier <span>🛒</span>
                        </h2>

                    </div>

                    <button
                        id="closeCart"
                        className="cart-close"
                        type="button"
                        aria-label="Fermer le panier"
                    >
                        ×
                    </button>

                </div>

                {/* CART ITEMS */}
                <div className="cart-items" id="cartItems">

                    <div className="cart-empty">

                        <span>🍕</span>

                        <h3>
                            Votre panier est vide
                        </h3>

                        <p>
                            Ajoutez vos créations préférées !
                        </p>

                    </div>

                </div>

                {/* CART FOOTER */}
                <div className="cart-footer">

                    <div className="cart-total-line">
                        <span>Sous-total</span>
                        <strong id="cartSubtotal">0 DT</strong>
                    </div>

                    <div className="cart-total-line">
                        <span>Livraison</span>
                        <strong id="cartDelivery">À confirmer</strong>
                    </div>

                    <div className="cart-total-line total-final">
                        <span>Total produits</span>
                        <strong id="cartTotal">0 DT</strong>
                    </div>

                    <button
                        id="clearCart"
                        className="clear-cart"
                        type="button"
                    >
                        Vider le panier
                    </button>

                    <button
                        className="checkout-button"
                        id="checkoutButton"
                        type="button"
                    >
                        CONTINUER MA COMMANDE <span>→</span>
                    </button>

                    <p className="cart-note">
                        Le paiement et la livraison seront confirmés
                        lors de la validation.
                    </p>

                </div>

            </aside>

            {/* CART NOTIFICATION */}
            <div
                className="cart-floating"
                id="cartNotice"
            >
                ✦ Produit ajouté !
            </div>

        </div>
    );
}

export default Menu;
