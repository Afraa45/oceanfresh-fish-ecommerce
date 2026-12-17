
import React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Fish,
  Shell,
  Waves,
  Truck,
  ShieldCheck,
  Leaf
} from "lucide-react";

import Header from "./components/Header.jsx";
import ProductCard from "./components/ProductCard.jsx";
import AdminPanel from "./components/AdminPanel.jsx";
import { getErrorMessage, productAPI } from "./services/api.js";

const categories = [
  { name: "Sea Fish", note: "Fresh catch of the day", icon: Fish },
  { name: "Prawns", note: "Sweet, tender & delicious", icon: Shell },
  { name: "Shellfish", note: "A taste of the ocean", icon: Waves },
  { name: "Premium", note: "Something special", icon: Leaf }
];

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(null);
  const [showAdmin, setShowAdmin] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await productAPI.getAll();
      setProducts(response.data.data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const visibleProducts = useMemo(() => {
    const list =
      activeCategory === "All"
        ? products
        : products.filter((p) => p.category === activeCategory);

    return list.slice(0, 8);
  }, [products, activeCategory]);

  function announce(type, text) {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 3500);
  }

  async function create(data) {
    setBusy(true);

    try {
      await productAPI.create(data);
      await loadProducts();
      announce("success", "Product added successfully.");
      return true;
    } catch (err) {
      announce(
        "error",
        err.response?.data?.message || getErrorMessage(err)
      );
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function update(id, data) {
    setBusy(true);

    try {
      await productAPI.update(id, data);
      await loadProducts();
      announce("success", "Product updated successfully.");
      return true;
    } catch (err) {
      announce(
        "error",
        err.response?.data?.message || getErrorMessage(err)
      );
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    try {
      await productAPI.remove(id);
      await loadProducts();
      announce("success", "Product deleted successfully.");
    } catch (err) {
      announce("error", getErrorMessage(err));
    }
  }

  return (
    <>
      <Header
        onAdmin={() => {
          setShowAdmin((v) => !v);
          setTimeout(
            () =>
              document
                .getElementById("manage")
                ?.scrollIntoView({ behavior: "smooth" }),
            50
          );
        }}
      />

      <main id="home">

        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-copy">
            <span className="hero-kicker">
              <span /> THE OCEAN, DELIVERED FRESH
            </span>

            <h1>
              Good food begins
              <br />
              with a <em>fresh catch.</em>
            </h1>

            <p>
              Thoughtfully selected seafood, fresh from the coast
              to your kitchen. Quality you can taste in every bite.
            </p>

            <a className="button button-cream" href="#products">
              Explore our catch <ArrowRight size={17} />
            </a>

            <div className="hero-note">
              <span>✳</span> Freshness is our promise, every single day.
            </div>
          </div>

          <div className="hero-art">
            <img
              src="https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=1200"
              alt="Fresh seafood selection"
            />
          </div>

          <div className="hero-stamp">
            FRESH
            <br />
            <strong>DAILY</strong>
            <small>FROM THE SEA</small>
          </div>
        </section>

        {/* PROMISE SECTION */}
        <section className="promise-strip">
          <div>
            <Truck />
            <span>
              <b>Freshly packed</b>
              <small>Handled with care</small>
            </span>
          </div>

          <div>
            <ShieldCheck />
            <span>
              <b>Quality checked</b>
              <small>Selected with care</small>
            </span>
          </div>

          <div>
            <Waves />
            <span>
              <b>Coastal goodness</b>
              <small>Inspired by the sea</small>
            </span>
          </div>
        </section>

        {/* CATEGORIES SECTION */}
        <section
          id="categories"
          className="content-section category-section"
        >
          <div className="section-top">
            <div>
              <span className="eyebrow">EXPLORE THE OCEAN</span>
              <h2>Find your fresh favourite.</h2>
              <p>A little something for every seafood lover.</p>
            </div>
          </div>

          <div className="category-grid">
            {categories.map(({ name, note, icon: Icon }) => (
              <button
                className={`category-card ${
                  activeCategory === name ? "selected" : ""
                }`}
                key={name}
                onClick={() => {
                  setActiveCategory(
                    activeCategory === name ? "All" : name
                  );

                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="category-icon">
                  <Icon size={25} />
                </span>

                <span>
                  <b>{name}</b>
                  <small>{note}</small>
                </span>

                <ArrowRight size={17} className="category-arrow" />
              </button>
            ))}
          </div>
        </section>

        {/* PRODUCTS SECTION */}
        <section
          id="products"
          className="content-section products-section"
        >
          <div className="section-top products-heading">
            <div>
              <span className="eyebrow">TODAY'S SELECTION</span>

              <h2>
                {activeCategory === "All"
                  ? "Fresh from the sea."
                  : `${activeCategory}, selected for you.`}
              </h2>

              <p>Good seafood deserves a place at your table.</p>
            </div>

            <button
              className="text-link"
              onClick={() => setActiveCategory("All")}
            >
              View all products <ArrowRight size={16} />
            </button>
          </div>

          {error && (
            <div className="notice error">
              {error}
              <button onClick={loadProducts}>Try again</button>
            </div>
          )}

          {loading ? (
            <div className="loading-state">
              Loading today's fresh catch…
            </div>
          ) : visibleProducts.length ? (
            <div className="product-grid">
              {visibleProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No products found in this category yet.
            </div>
          )}
        </section>

        {/* CALLOUT SECTION */}
        <section className="callout">
          <div>
            <span className="eyebrow">
              A BETTER SEAFOOD EXPERIENCE
            </span>

            <h2>
              From our coast
              <br />
              to your table.
            </h2>

            <p>
              Discover the simple pleasure of fresh,
              carefully selected seafood.
            </p>
          </div>

          <a href="#products" className="button button-cream">
            Shop the selection <ArrowRight size={17} />
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section
          id="about"
          className="content-section about-section"
        >
          <div className="about-content">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=1000"
                alt="Fresh seafood"
              />
            </div>

            <div className="about-text">
              <span className="eyebrow">OUR STORY</span>

              <h2>
                Bringing the ocean closer to your table.
              </h2>

              <p>
                Welcome to OceanFresh! We believe that good food
                begins with fresh and quality ingredients.
                Our goal is to make fresh seafood shopping
                simple and convenient.
              </p>

              <p>
                From fresh fish to delicious prawns and
                shellfish, explore our selection and enjoy
                the goodness of the sea with OceanFresh.
              </p>

              <a href="#products" className="button button-cream">
                Explore our products
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="content-section contact-section"
        >
          <div className="contact-heading">
            <span className="eyebrow">
              WE'D LOVE TO HEAR FROM YOU
            </span>

            <h2>Get in touch with us.</h2>

            <p>
              Have a question? Feel free to reach out to OceanFresh.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <span className="contact-icon">✉</span>
              <h3>Email Us</h3>
              <p>For enquiries and support</p>

              <a href="mailto:hello@oceanfresh.example">
                hello@oceanfresh.example
              </a>
            </div>

            <div className="contact-card">
              <span className="contact-icon">⌖</span>
              <h3>Our Location</h3>
              <p>Visit our store location</p>
              <span>Chennai, Tamil Nadu, India</span>
            </div>

            <div className="contact-card">
              <span className="contact-icon">◷</span>
              <h3>Customer Support</h3>
              <p>We are happy to help you</p>
              <span>Monday – Saturday</span>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-main">
          <div className="brand footer-brand">
            <span className="brand-mark">
              <Fish size={22} />
            </span>

            <span>
              ocean<span className="brand-accent">fresh</span>
              <small>FRESH FROM THE SEA</small>
            </span>
          </div>

          <p>
            Fresh seafood. Thoughtful selection.
            <br />
            A little more ocean goodness in every meal.
          </p>

          <div>
            <b>Get in touch</b>
            <a href="mailto:hello@oceanfresh.example">
              hello@oceanfresh.example
            </a>
            <span>Chennai, Tamil Nadu, India</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} OceanFresh. Demo storefront.
          </span>

          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {showAdmin && (
        <AdminPanel
          products={products}
          onCreate={create}
          onUpdate={update}
          onDelete={remove}
          busy={busy}
          notice={notice}
          onClose={() => setShowAdmin(false)}
        />
      )}

      <button
        className="floating-admin"
        onClick={() => {
          setShowAdmin((v) => !v);

          setTimeout(
            () =>
              document
                .getElementById("manage")
                ?.scrollIntoView({ behavior: "smooth" }),
            50
          );
        }}
      >
        Manage products
      </button>
    </>
  );
}
