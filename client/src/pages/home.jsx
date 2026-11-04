import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout, getProfile } from "../redux/authSlice";
import { useEffect } from "react";
import { getProducts } from "../redux/productSlice";
import ProductCard from "../components/productCard";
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
        error: productsError
    } = useSelector(
        (state) => state.products
    );

    const cartItems = useSelector(
        (state) => state.cart.items
    );

    useEffect(() => {
        if (token) {
            dispatch(getProfile());
        }
    }, [token, dispatch]);

    useEffect(() => {
        if (token) {
            dispatch(getProducts());
        }
    }, [token, dispatch]);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <div className="home-page">

            <div className="home-header">

                <h1>Welcome to Hari's DumKart</h1>

                {loading && <p>Loading Profile...</p>}

                {error && <p>{error}</p>}

                {user && (
                    <div>
                        <h2>Hello, {user.name}</h2>

                        <p>
                            You are successfully logged in
                        </p>

                        <p>
                            Email: {user.email}
                        </p>

                        <p>
                            Role: {user.role}
                        </p>
                    </div>
                )}

                <p>
                    Items in cart: {cartItems.length}
                </p>
                <button
                   className="orders-button"
                   onClick={()=> navigate("/my-orders")}
                   >
                    📦 My Orders
                   </button>
                <button
                    className="cart-button"
                    onClick={() => navigate("/cart")}
                >
                    🛒 View Cart ({cartItems.length})
                </button>

            </div>


            <div className="products-section">

                <h2>Our Products</h2>

                {productsLoading && (
                    <p>Loading products...</p>
                )}

                {productsError && (
                    <p>{productsError}</p>
                )}

                <div className="products-container">

                    {products.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}

                </div>

            </div>


            <button
                className="logout-button"
                onClick={handleLogout}
            >
                Logout
            </button>

        </div>
    );
}

export default Home;