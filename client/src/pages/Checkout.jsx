import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/cartSlice";
import { createOrder } from "../services/orderService";
import "./Checkout.css";

function Checkout() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { items } = useSelector((state) => state.cart);
    const { user } = useSelector((state) => state.auth);

    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [pincode, setPincode] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const subTotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const handlePlaceOrder = async () => {
        // Validate address
        if (!address.trim() || !city.trim() || !pincode.trim()) {
            setError("Please fill all address fields");
            return;
        }

        // Check cart
        if (items.length === 0) {
            setError("Your cart is empty");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const orderData = {
                items: items.map((item) => ({
                    product: item._id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                })),

                shippingAddress: {
                    address: address,
                    city: city,
                    pincode: pincode,
                },

                totalAmount: subTotal,
            };

            console.log("Sending order:", orderData);

            const response = await createOrder(orderData);

            console.log("Order created:", response);

            dispatch(clearCart());

            alert("Order placed successfully!");

            navigate("/");
        } catch (error) {
            console.error("Order error:", error);

            setError(
                error.response?.data?.message ||
                "Failed to place order"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="checkout-page">

            <h1>Checkout</h1>

            <div className="checkout-container">

                {/* Customer Details */}

                <div className="customer-section">

                    <h2>Customer Details</h2>

                    <div className="checkout-field">
                        <label>Name</label>

                        <input
                            type="text"
                            value={user?.name || ""}
                            readOnly
                        />
                    </div>

                    <div className="checkout-field">
                        <label>Email</label>

                        <input
                            type="email"
                            value={user?.email || ""}
                            readOnly
                        />
                    </div>

                    <div className="checkout-field">
                        <label>Address</label>

                        <textarea
                            value={address}
                            onChange={(e) =>
                                setAddress(e.target.value)
                            }
                            placeholder="Enter your address"
                            rows="4"
                        />
                    </div>

                    <div className="checkout-row">

                        <div className="checkout-field">
                            <label>City</label>

                            <input
                                type="text"
                                value={city}
                                onChange={(e) =>
                                    setCity(e.target.value)
                                }
                                placeholder="Enter city"
                            />
                        </div>

                        <div className="checkout-field">
                            <label>Pincode</label>

                            <input
                                type="text"
                                value={pincode}
                                onChange={(e) =>
                                    setPincode(e.target.value)
                                }
                                placeholder="Enter pincode"
                            />
                        </div>

                    </div>

                    {error && (
                        <p className="checkout-error">
                            {error}
                        </p>
                    )}

                </div>


                {/* Order Summary */}

                <div className="checkout-summary">

                    <h2>Order Summary</h2>

                    {items.map((item) => (
                        <div
                            className="checkout-item"
                            key={item._id}
                        >

                            <img
                                src={item.image}
                                alt={item.name}
                            />

                            <div>
                                <h3>{item.name}</h3>

                                <p>
                                    ₹{item.price} × {item.quantity}
                                </p>

                                <p>
                                    ₹{item.price * item.quantity}
                                </p>
                            </div>

                        </div>
                    ))}

                    <div className="checkout-total">
                        <span>Subtotal</span>
                        <span>₹{subTotal}</span>
                    </div>

                    <div className="checkout-total">
                        <span>Delivery</span>
                        <span>Free</span>
                    </div>

                    <hr />

                    <div className="checkout-grand-total">
                        <span>Grand Total</span>
                        <span>₹{subTotal}</span>
                    </div>

                    <button
                        className="place-order-button"
                        onClick={handlePlaceOrder}
                        disabled={loading}
                    >
                        {loading
                            ? "Placing Order..."
                            : "Place Order"}
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Checkout;