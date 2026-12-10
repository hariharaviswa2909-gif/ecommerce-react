
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import { logout, getProfile } from "../redux/authSlice";
import { getProducts } from "../redux/productSlice";
import ProductCard from "../components/ProductCard";


import "./Home.css";

function Home() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user, token, loading, error } = useSelector(
        (state) => state.auth
    );

    const {
        products,
        loading: productsLoading,
        error: productsError,
    } = useSelector((state) => state.products);

    const cartItems = useSelector(
        (state) => state.cart.items
    );

    useEffect(() => {
        if (token) {
            dispatch(getProfile());
        }
        dispatch(getProducts());
    }, [token, dispatch]);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <div className="home-page">

            {/* HEADER */}
            <header className="store-header">
                <div className="header-container">

                    <Link to="/" className="store-logo">
                        Ess<span>cart.</span>
                    </Link>

                    <nav className="main-navigation">
                        <a href="#home">Home</a>
                        <a href="#products">Shop</a>

                        {user && (
                            <button onClick={() => navigate("/my-orders")}>
                                My Orders
                            </button>
                        )}
                    </nav>

                    <div className="header-actions">
                        <button
                            className="header-cart-button"
                            onClick={() => navigate("/cart")}
                        >
                            🛒 Cart
                            <span>{cartItems.length}</span>
                        </button>

                        {user ? (
                            <button
                                className="header-logout-button"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        ) : (
                            <>
                             <button
                                className="header-login-button"
                                onClick={() => navigate("/login")}
                            >
                                Login
                            </button>

                            <button
                                className="header-signup-button"
                                onClick={() => navigate("/register")}
                            >
                                Register
                            </button>
                            </>
                        )}
                    </div>

                </div>
            </header>

            {/* HERO SECTION */}
            <section className="hero-section" id="home">
                <div className="hero-container">

                    <div className="hero-content">
                        <span className="hero-label">
                            WELCOME TO Esscart
                        </span>

                        <h1>
                            Discover Products
                            <br />
                            You'll <span>Love.</span>
                        </h1>

                        <p>
                            Find your everyday essentials and discover
                            quality products at amazing prices.
                        </p>

                        {user && (
                            <div className="customer-greeting">
                                {loading
                                    ? "Loading your profile..."
                                    : `Welcome back, ${user.name}!`}
                            </div>
                        )}

                        {error && (
                            <p className="home-error">{error}</p>
                        )}

                        <button
                            className="hero-shop-button"
                            onClick={() =>
                                document.getElementById("products")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                        >
                            Explore Products <span>→</span>
                        </button>
                    </div>

                    <div className="hero-decoration">
                        <div className="hero-circle">
                            <span>🛍️</span>
                        </div>
                        <div className="hero-floating-card">
                            <span>✨</span>
                            <div>
                                <strong>Happy Shopping</strong>
                                <small>Find something you love</small>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* BENEFITS SECTION */}
            <section className="benefits-section">
                <div className="benefit-item">
                    <span>🚚</span>
                    <div>
                        <h3>Easy Shopping</h3>
                        <p>Browse products with ease</p>
                    </div>
                </div>

                <div className="benefit-item">
                    <span>🔒</span>
                    <div>
                        <h3>Secure Account</h3>
                        <p>Your account is protected</p>
                    </div>
                </div>

                <div className="benefit-item">
                    <span>📦</span>
                    <div>
                        <h3>Order Tracking</h3>
                        <p>Keep track of your orders</p>
                    </div>
                </div>
            </section>

            {/* PRODUCTS SECTION */}
            <section className="products-section" id="products">

                <div className="section-heading">
                    <div>
                        <span className="section-label">
                            OUR COLLECTION
                        </span>
                        <h2>Explore Our Products</h2>
                        <p>
                            Discover products selected for your everyday needs.
                        </p>
                    </div>

                    <button
                        className="view-cart-link"
                        onClick={() => navigate("/cart")}
                    >
                        View Cart →
                    </button>
                </div>

                {productsLoading && (
                    <p className="products-message">
                        Loading products...
                    </p>
                )}

                {productsError && (
                    <p className="products-error">
                        {productsError}
                    </p>
                )}

                {!productsLoading && !productsError && (
                    <div className="products-container">
                        {products.length > 0 ? (
                            products.map((product) => (
                                <ProductCard
                                    key={product._id}
                                    product={product}
                                />
                            ))
                        ) : (
                            <p className="products-message">
                                No products available at the moment.
                            </p>
                        )}
                    </div>
                )}

            </section>

            {/* FOOTER */}
            <footer className="store-footer">
                <div className="footer-container">

                    <div className="footer-about">
                        <Link to="/" className="footer-logo">
                            Ess<span>cart.</span>
                        </Link>
                        <p>
                            Discover products you love.
                            Making your shopping experience simple and enjoyable.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <a href="#home">Home</a>
                        <a href="#products">Shop Products</a>
                        <button onClick={() => navigate("/my-orders")}>
                            My Orders
                        </button>
                        <button onClick={() => navigate("/cart")}>
                            My Cart
                        </button>
                    </div>

                    <div className="footer-links">
                        <h3>Your Account</h3>
                        {user ? (
                            <>
                                <p>Welcome, {user.name}</p>
                                <p>Email: {user.email}</p>
                                <button onClick={handleLogout}>
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    className="header-login-button"
                                    onClick={() => navigate("/login")}
                                >
                                    Login
                                </button>
                                <button
                                    className="header-signup-button"
                                    onClick={() => navigate("/register")}
                                >
                                    Register
                                </button>
                            </>
                        )}
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Esscart.
                        All rights reserved.
                    </p>
                </div>
            </footer>

        </div>
    );
}

export default Home;
