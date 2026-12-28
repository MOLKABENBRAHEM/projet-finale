
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/pizzaCraft.css";
import { LanguageSwitcher, useLanguage } from "../i18n/LanguageContext";

/* INGREDIENTS */

const ingredients = [
  {
    id: "mozzarella",
    name: "Mozzarella",
    price: 2,
    image: "/images/ingredients/mozzarella.png",
    positions: [[30, 30], [55, 23], [72, 43], [42, 55], [25, 68], [65, 72]]
  },
  {
    id: "champignon",
    name: "Mushrooms",
    price: 2,
    image: "/images/ingredients/champignon.png",
    positions: [[25, 43], [60, 35], [48, 68]]
  },
  {
    id: "olive",
    name: "Olives",
    price: 1.5,
    image: "/images/ingredients/olive.png",
    positions: [[40, 25], [70, 55], [30, 75]]
  },
  {
    id: "tomate",
    name: "Tomatoes",
    price: 1.5,
    image: "/images/ingredients/tomate.png",
    positions: [[50, 30], [25, 55], [68, 70]]
  },
  {
    id: "basilic",
    name: "Fresh basil",
    price: 1,
    image: "/images/ingredients/basilic.png",
    positions: [[35, 45], [65, 25], [55, 75]]
  }
];

/* PRICES */

const sizePrices = {
  Small: 12,
  Medium: 16,
  Large: 20
};

const doughPrices = {
  Classic: 0,
  Thin: 1,
  "Cheese crust": 3
};

const saucePrices = {
  Tomato: 0,
  Cream: 1.5,
  Pesto: 2
};

/* IMAGES */

const doughImages = {
  Classic: "/images/craft/dough-classic.jpeg",
  Thin: "/images/craft/dough-classic.jpeg",
  "Cheese crust": "/images/craft/dough-cheese.jpeg"
};

const sauceImages = {
  Tomato: "/images/craft/sauce-tomato.jpeg",
  Cream: "/images/craft/sauce-cream.jpeg",
  Pesto: "/images/craft/sauce-pesto.jpeg"
};

const formatPrice = (price) => `${price.toFixed(2)} DT`;

/* BLING BLING STARS */

const sparkleStars = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  x: `${(i * 37) % 100}%`,
  y: `${(i * 61) % 100}%`,
  delay: `${(i % 9) * 0.7}s`,
  duration: `${2 + (i % 5)}s`,
  size: `${10 + (i % 4) * 8}px`,
  symbol: i % 3 === 0 ? "✦" : "✧"
}));

function BlingBackground() {
  return (
    <div className="bling-background" aria-hidden="true">
      {sparkleStars.map((star) => (
        <span
          key={star.id}
          className="bling-star"
          style={{
            "--x": star.x,
            "--y": star.y,
            "--delay": star.delay,
            "--duration": star.duration,
            "--size": star.size
          }}
        >
          {star.symbol}
        </span>
      ))}
    </div>
  );
}

function PizzaCraft() {
  const [navOpen, setNavOpen] = useState(false);
  const { t } = useLanguage();
  const [started, setStarted] = useState(false);
  const [size, setSize] = useState("Medium");
  const [dough, setDough] = useState("Classic");
  const [sauce, setSauce] = useState("Tomato");
  const [selected, setSelected] = useState(["mozzarella"]);
  const [changing, setChanging] = useState(false);

  const changeOption = (setter, value) => {
    setter(value);
    setChanging(true);

    window.setTimeout(() => {
      setChanging(false);
    }, 350);
  };

  const toggleIngredient = (id) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );

    setChanging(true);

    window.setTimeout(() => {
      setChanging(false);
    }, 350);
  };

  const ingredientsTotal = ingredients
    .filter((item) => selected.includes(item.id))
    .reduce((total, item) => total + item.price, 0);

  const total =
    sizePrices[size] +
    doughPrices[dough] +
    saucePrices[sauce] +
    ingredientsTotal;

  const resetPizza = () => {
    setSize("Medium");
    setDough("Classic");
    setSauce("Tomato");
    setSelected(["mozzarella"]);

    setChanging(true);

    window.setTimeout(() => {
      setChanging(false);
    }, 350);
  };

  /* WELCOME SCREEN */

  if (!started) {
    return (
      <main className="craft-welcome">
        <BlingBackground />

        <div className="welcome-content">
          <span className="craft-eyebrow">
            PIZZA PETE'S EXPERIENCE
          </span>

          <h1>Create Your Perfect Pizza</h1>

          <p>
            Choose your dough, your sauce and your favorite ingredients.
            Your pizza, your rules.
          </p>

          <button
            className="start-craft-btn"
            onClick={() => setStarted(true)}
          >
            START CREATING <span>→</span>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="pizza-craft-page">

      {/* ANIMATED BLING BACKGROUND */}

      <BlingBackground />

      {/* HEADER */}

      <header className="craft-header">
        <div>
          <span className="craft-eyebrow">PIZZA PETE'S</span>
          <h1>Pizza Creator</h1>
          <p>Build a pizza that is uniquely yours.</p>
        </div>

        <div className="craft-header-actions">
          <LanguageSwitcher />
          <Link className="craft-account-link" to="/auth">{t("signIn")}</Link>
          <button className="craft-menu-toggle" type="button" aria-label="Open navigation" aria-expanded={navOpen} onClick={() => setNavOpen((open) => !open)}>☰</button>
          <button className="reset-btn" onClick={resetPizza}>
            ↻ Reset
          </button>
        </div>
        {navOpen && <nav className="craft-mobile-nav">
          <Link to="/" onClick={() => setNavOpen(false)}>{t("home")}</Link>
          <Link to="/menu" onClick={() => setNavOpen(false)}>{t("menu")}</Link>
          <Link to="/auth" onClick={() => setNavOpen(false)}>{t("signIn")}</Link>
        </nav>}
      </header>

      <div className="craft-layout">

        {/* PIZZA PREVIEW */}

        <section className="creation-preview">

          <div className="preview-heading">
            <span>YOUR CREATION</span>
            <span className="live-label">● LIVE PREVIEW</span>
          </div>

          <div className="pizza-stage">

            <div
              className={`pizza-rotator ${
                changing ? "pizza-changing" : ""
              }`}
            >
              <div className={`real-pizza size-${size.toLowerCase()}`}>

                <div
                  className={`pizza-crust dough-${dough
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >

                  {/* DOUGH */}

                  <img
                    key={dough}
                    src={doughImages[dough]}
                    alt={`${dough} pizza dough`}
                    className="pizza-dough-image"
                  />

                  {/* SAUCE */}

                  <img
                    key={sauce}
                    src={sauceImages[sauce]}
                    alt={`${sauce} sauce`}
                    className="sauce-layer"
                  />

                  {/* TOPPINGS */}

                  <div className="pizza-ingredients">
                    {ingredients
                      .filter((item) => selected.includes(item.id))
                      .map((item) =>
                        item.positions.map((position, index) => (
                          <img
                            key={`${item.id}-${index}`}
                            src={item.image}
                            alt={item.name}
                            className={`real-topping topping-${item.id}`}
                            style={{
                              left: `${position[0]}%`,
                              top: `${position[1]}%`
                            }}
                          />
                        ))
                      )}
                  </div>

                </div>
              </div>
            </div>

          </div>

          <div className="preview-footer">
            <span>{size} Pizza</span>
            <span>{dough} Dough</span>
            <span>{sauce} Sauce</span>
          </div>

        </section>

        {/* CONFIGURATION */}

        <section className="craft-controls">

          {/* SIZE */}

          <div className="control-section">
            <div className="section-title">
              <span>01</span>
              <div>
                <h2>Choose your size</h2>
                <p>Select your pizza size.</p>
              </div>
            </div>

            <div className="option-grid">
              {Object.entries(sizePrices).map(([name, price]) => (
                <button
                  type="button"
                  key={name}
                  className={`option-card ${
                    size === name ? "active" : ""
                  }`}
                  onClick={() => changeOption(setSize, name)}
                >
                  <strong>{name}</strong>
                  <span>{formatPrice(price)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* DOUGH */}

          <div className="control-section">
            <div className="section-title">
              <span>02</span>
              <div>
                <h2>Choose your dough</h2>
                <p>Start with your favorite base.</p>
              </div>
            </div>

            <div className="option-grid">
              {Object.entries(doughPrices).map(([name, price]) => (
                <button
                  type="button"
                  key={name}
                  className={`option-card ${
                    dough === name ? "active" : ""
                  }`}
                  onClick={() => changeOption(setDough, name)}
                >
                  <strong>{name}</strong>
                  <span>
                    {price === 0 ? "Included" : `+${formatPrice(price)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* SAUCE */}

          <div className="control-section">
            <div className="section-title">
              <span>03</span>
              <div>
                <h2>Choose your sauce</h2>
                <p>Add the flavor you love.</p>
              </div>
            </div>

            <div className="option-grid">
              {Object.entries(saucePrices).map(([name, price]) => (
                <button
                  type="button"
                  key={name}
                  className={`option-card ${
                    sauce === name ? "active" : ""
                  }`}
                  onClick={() => changeOption(setSauce, name)}
                >
                  <strong>{name}</strong>
                  <span>
                    {price === 0 ? "Included" : `+${formatPrice(price)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* INGREDIENTS */}

          <div className="control-section">
            <div className="section-title">
              <span>04</span>
              <div>
                <h2>Add your ingredients</h2>
                <p>Pick your favorite toppings.</p>
              </div>
            </div>

            <div className="ingredient-list">
              {ingredients.map((item) => {
                const isSelected = selected.includes(item.id);

                return (
                  <button
                    type="button"
                    key={item.id}
                    className={`ingredient-card ${
                      isSelected ? "active" : ""
                    }`}
                    onClick={() => toggleIngredient(item.id)}
                  >
                    <img src={item.image} alt={item.name} />
                    <span>{item.name}</span>
                    <strong>+{formatPrice(item.price)}</strong>
                    <span className="ingredient-check">
                      {isSelected ? "✓" : "+"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TOTAL */}

          <div className="price-summary">
            <div>
              <span className="total-label">YOUR TOTAL</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <button
              className="add-pizza-btn"
              onClick={() => {
                alert(`Your custom pizza total is ${formatPrice(total)}`);
              }}
            >
              ADD TO CART →
            </button>
          </div>

        </section>
      </div>

      <button
        className="back-craft-btn"
        onClick={() => setStarted(false)}
      >
        ← Back
      </button>

    </main>
  );
}

export default PizzaCraft;
