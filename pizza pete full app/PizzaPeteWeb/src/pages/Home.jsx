
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/home.css";
import { LanguageSwitcher, useLanguage } from "../i18n/LanguageContext";
import { useCurrentUser } from "../hooks/useCurrentUser";

function Home() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { t } = useLanguage();
    const user = useCurrentUser();
    return (
        <>
            <div className="ambient-light"></div>
            <div className="scroll-progress" id="scrollProgress"></div>

            {/* NAVIGATION */}
            <header className="navbar">

                <Link to="/" className="logo">
                    PIZZA<span>PETE'S</span>
                </Link>

                <nav className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">

                    <Link to="/" className="active">
                        {t("home")}
                    </Link>

                    <Link to="/menu">
                        {t("menu")}
                    </Link>

                    <Link to="/pizza-craft" className="nav-craft">
                        {t("create")} <span>✦</span>
                    </Link>

                    <a href="#story">
                        {t("story")}
                    </a>

                    <Link to="/account" className="nav-account">
                        {t("account")} ↗
                    </Link>

                    {!user && <Link to="/auth" className="nav-login" onClick={() => setMenuOpen(false)}>{t("signIn")}</Link>}
                </nav>

                <div className="home-nav-controls">
                    <LanguageSwitcher />
                </div>
                <button
                    className="menu-toggle"
                    id="menuToggle"
                    aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span></span>
                    <span></span>
                </button>

            </header>

            <main>

                {/* HERO */}
                <section className="hero">

                    <video
                        className="hero-video"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        poster="/images/hero/home-poster.png"
                    >
                        <source
                            src="/videos/hero-pizza.mp4"
                            type="video/mp4"
                        />
                        Votre navigateur ne supporte pas la vidéo.
                    </video>

                    <div className="hero-shade"></div>

                    <div className="hero-content">

                        <p className="eyebrow">
                            <span></span> THE ART OF REAL PIZZA
                        </p>

                        <h1>
                            NOT JUST<br />
                            <span>PIZZA.</span>
                            <em>PASSION.</em>
                        </h1>

                        <p className="hero-description">
                            Des ingrédients frais. Une pâte artisanale.
                            Une expérience qui se déguste avec les yeux.
                        </p>

                        {/* HERO BUTTONS */}
                        <div className="hero-actions">

                            <Link
                                to="/menu"
                                className="discover-link"
                            >
                                DÉCOUVRIR LE MENU <span>↗</span>
                            </Link>

                            <Link
                                to="/pizza-craft"
                                className="create-pizza-link"
                            >
                                CRÉER MA PIZZA <span>✦</span>
                            </Link>

                            <span className="hero-note">
                                FRESHLY MADE · EVERY DAY
                            </span>

                        </div>

                    </div>

                    <div className="hero-side-text">
                        MADE WITH PASSION — SINCE DAY ONE
                    </div>

                    <div className="hero-bottom">
                        SCROLL TO EXPLORE <span>↓</span>
                    </div>

                    {/* FLOATING INGREDIENTS */}
                    <div className="ingredient-scene hero-scene">

                        <img
                            src="/images/ingredients/tomate.png"
                            className="ingredient tomato float-one"
                            alt="Tomate"
                        />

                        <img
                            src="/images/ingredients/basilic.png"
                            className="ingredient basil float-two"
                            alt="Basilic"
                        />

                        <img
                            src="/images/ingredients/mozzarella.png"
                            className="ingredient cheese float-three"
                            alt="Mozzarella"
                        />

                        <img
                            src="/images/ingredients/olive.png"
                            className="ingredient olive float-four"
                            alt="Olives"
                        />

                        <img
                            src="/images/ingredients/champignon.png"
                            className="ingredient mushroom float-five"
                            alt="Champignon"
                        />

                    </div>

                </section>

                {/* MOVING STRIP */}
                <div className="motion-strip">

                    <div className="strip-track">
                        <span>FRESH INGREDIENTS ✳</span>
                        <span>ITALIAN PASSION ✳</span>
                        <span>REAL TASTE ✳</span>
                        <span>FRESH INGREDIENTS ✳</span>
                        <span>ITALIAN PASSION ✳</span>
                        <span>REAL TASTE ✳</span>
                    </div>

                </div>

                {/* STORY */}
                <section className="story-section" id="story">

                    <div className="story-copy reveal">

                        <p className="eyebrow">
                            <span></span> OUR PHILOSOPHY
                        </p>

                        <h2>
                            THE SECRET<br />
                            IS IN THE<br />
                            <span>DETAILS.</span>
                        </h2>

                        <p>
                            Chaque ingrédient a son importance. Nous sélectionnons
                            des produits frais pour créer des pizzas généreuses,
                            gourmandes et pleines de caractère.
                        </p>

                        <Link to="/menu" className="text-link">
                            EXPLORE OUR MENU <span>↗</span>
                        </Link>

                    </div>

                    <div className="story-visual reveal">

                        <div className="story-image-frame">
                            <img
                                src="/images/pizzas/margherita.jpg"
                                alt="Pizza Margherita"
                            />
                        </div>

                        <div className="story-orbit orbit-one"></div>
                        <div className="story-orbit orbit-two"></div>

                        <span className="story-number">
                            01 / FRESHNESS
                        </span>

                        <img
                            src="/images/ingredients/basilic.png"
                            className="story-floating basil-story"
                            alt="Basilic"
                        />

                        <img
                            src="/images/ingredients/tomate.png"
                            className="story-floating tomato-story"
                            alt="Tomate"
                        />

                    </div>

                </section>

                {/* 3D INGREDIENT EXPERIENCE */}
                <section className="ingredients-section">

                    <div className="ingredients-heading reveal">

                        <p className="eyebrow">
                            <span></span> FRESHNESS IN MOTION
                        </p>

                        <h2>
                            REAL FOOD.<br />
                            <span>REAL MAGIC.</span>
                        </h2>

                        <p>
                            La fraîcheur prend vie, ingrédient après ingrédient.
                        </p>

                    </div>

                    <div className="ingredient-stage" id="ingredientStage">

                        <div className="stage-glow"></div>
                        <div className="stage-ring ring-a"></div>
                        <div className="stage-ring ring-b"></div>

                        <div className="pizza-main">
                            <img
                                src="/images/pizzas/margherita.jpg"
                                alt="Pizza Margherita en vedette"
                            />
                        </div>

                        <img
                            src="/images/ingredients/tomate.png"
                            className="stage-item stage-tomato"
                            alt="Tomate"
                        />

                        <img
                            src="/images/ingredients/basilic.png"
                            className="stage-item stage-basil"
                            alt="Basilic"
                        />

                        <img
                            src="/images/ingredients/mozzarella.png"
                            className="stage-item stage-cheese"
                            alt="Mozzarella"
                        />

                        <img
                            src="/images/ingredients/olive.png"
                            className="stage-item stage-olive"
                            alt="Olives"
                        />

                        <img
                            src="/images/ingredients/champignon.png"
                            className="stage-item stage-mushroom"
                            alt="Champignons"
                        />

                        <span className="stage-label label-left">
                            FRESH TOMATO
                        </span>

                        <span className="stage-label label-right">
                            100% PASSION
                        </span>

                    </div>

                    <div className="ingredients-footer">
                        <span>01 — SELECT</span>
                        <span>02 — PREPARE</span>
                        <span>03 — ENJOY</span>
                    </div>

                </section>

                {/* MENU */}
                <section className="menu-section">

                    <div className="menu-heading reveal">

                        <div>
                            <p className="eyebrow">
                                <span></span> THE GOOD STUFF
                            </p>

                            <h2>
                                MADE TO<br />
                                <span>MAKE YOU SMILE.</span>
                            </h2>
                        </div>

                        <Link to="/menu" className="menu-all-link">
                            VIEW FULL MENU ↗
                        </Link>

                    </div>

                    <div className="menu-cards">

                        <article className="food-card reveal">

                            <div className="food-image">
                                <img
                                    src="/images/pizzas/margherita.jpg"
                                    alt="Margherita"
                                />
                                <span className="food-index">01</span>
                            </div>

                            <div className="food-info">
                                <span>THE CLASSIC</span>
                                <h3>Margherita</h3>
                                <p>Tomate · Mozzarella · Basilic</p>
                            </div>

                        </article>

                        <article className="food-card reveal">

                            <div className="food-image">
                                <img
                                    src="/images/pizzas/capricciosa.jpg"
                                    alt="Capricciosa"
                                />
                                <span className="food-index">02</span>
                            </div>

                            <div className="food-info">
                                <span>THE ORIGINAL</span>
                                <h3>Capricciosa</h3>
                                <p>
                                    Une combinaison généreuse et savoureuse.
                                </p>
                            </div>

                        </article>

                        <article className="food-card reveal">

                            <div className="food-image">
                                <img
                                    src="/images/drinks/Berry Fizz.png"
                                    alt="Berry Fizz"
                                />
                                <span className="food-index">03</span>
                            </div>

                            <div className="food-info">
                                <span>THE REFRESHER</span>
                                <h3>Berry Fizz</h3>
                                <p>
                                    Une touche fruitée et rafraîchissante.
                                </p>
                            </div>

                        </article>

                    </div>

                </section>

                {/* FINAL CTA */}
                <section className="final-section">

                    <div className="final-decoration">P</div>

                    <p className="eyebrow">
                        <span></span> YOUR NEXT FAVORITE
                    </p>

                    <h2>
                        HUNGRY<br />
                        FOR <span>MORE?</span>
                    </h2>

                    <Link to="/menu" className="final-link">
                        LET'S ORDER <span>↗</span>
                    </Link>

                    <img
                        src="/images/ingredients/basilic.png"
                        className="final-basil"
                        alt=""
                    />

                    <img
                        src="/images/ingredients/tomate.png"
                        className="final-tomato"
                        alt=""
                    />

                </section>

            </main>

            {/* FOOTER */}
            <footer className="footer">

                <Link to="/" className="logo">
                    PIZZA<span>PETE'S</span>
                </Link>

                <p>GOOD PIZZA. GOOD MOOD. © 2026</p>

                <a href="#top">BACK TO TOP ↑</a>

            </footer>

        </>
    );
}

export default Home;
