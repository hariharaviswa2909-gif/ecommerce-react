
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/cartSlice";
import {
    createPaymentOrder,
    verifyPayment,
} from "../services/orderService";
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
        if (!address.trim() || !city.trim() || !pincode.trim()) {
            setError("Please fill all address fields");
            return;
        }

        if (items.length === 0) {
            setError("Your cart is empty");
            return;
        }

        if (!window.Razorpay) {
            setError("Payment gateway could not be loaded. Please refresh the page.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            // Send product IDs and quantities to the backend.
            // Backend calculates the actual amount using database prices.
            const orderData = {
                items: items.map((item) => ({
                    product: item._id,
                    quantity: item.quantity,
                })),

                shippingAddress: {
                    address,
                    city,
                    pincode,
                },
            };

            // Create Razorpay payment order
            const response = await createPaymentOrder(orderData);

            console.log("Payment order created:", response);

            const options = {
                key: response.key,
                amount: response.paymentOrder.amount,
                currency: response.paymentOrder.currency,
                name: "Esscart",
                description: "Ecommerce Purchase",
                order_id: response.paymentOrder.id,

                prefill: {
                    name: user?.name || "",
                    email: user?.email || "",
                },

                theme: {
                    color: "#3399cc",
                },

                // Called after Razorpay checkout succeeds
                handler: async function (paymentResponse) {
                    try {
                        setError("");

                        // Verify payment with backend
                        const verificationResponse = await verifyPayment({
                            ...paymentResponse,
                            orderId: response.orderId,
                        });

                        console.log(
                            "Payment verified:",
                            verificationResponse
                        );

                        // Clear cart only after successful verification
                        dispatch(clearCart());

                        alert("Payment successful! Your order has been placed.");

                        navigate("/my-orders");
                    } catch (verificationError) {
                        console.error(
                            "Payment verification error:",
                            verificationError
                        );

                        setError(
                            verificationError.response?.data?.message ||
                            "Payment verification failed. Please contact support before retrying."
                        );
                    } finally {
                        setLoading(false);
                    }
                },

                modal: {
                    ondismiss: function () {
                        setLoading(false);

                        setError(
            "Payment was cancelled or the checkout was closed. Your cart is still available."
        );
                    },
                },
            };

            const razorpay = new window.Razorpay(options);

            razorpay.on("payment.failed", function (paymentError) {
    console.error("Razorpay Payment Failed:", paymentError);

    const failureMessage =
        paymentError.error?.description ||
        "Your payment could not be completed.";

    setError(
        `${failureMessage} Your cart is safe. Please try again.`
    );

    setLoading(false);
});

            razorpay.open();

        } catch (error) {
            console.error("Checkout error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to initiate payment. Please try again."
            );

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
                            onChange={(e) => setAddress(e.target.value)}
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
                                onChange={(e) => setCity(e.target.value)}
                                placeholder="Enter city"
                            />
                        </div>

                        <div className="checkout-field">
                            <label>Pincode</label>

                            <input
                                type="text"
                                value={pincode}
                                onChange={(e) => setPincode(e.target.value)}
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
                        {loading ? "Processing Payment..." : "Pay Now"}
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Checkout;
