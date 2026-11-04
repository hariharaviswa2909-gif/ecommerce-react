import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getMyOrders } from "../redux/orderSlice";
import "./MyOrders.css";

function MyOrders() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        orders,
        loading,
        error,
    } = useSelector((state) => state.orders);

    useEffect(() => {
        dispatch(getMyOrders());
    }, [dispatch]);

    const getStatusClass = (status) => {
        switch (status) {
            case "Pending":
                return "status-pending";

            case "Processing":
                return "status-processing";

            case "Shipped":
                return "status-shipped";

            case "Delivered":
                return "status-delivered";

            case "Cancelled":
                return "status-cancelled";

            default:
                return "";
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div className="my-orders-page">

            <div className="orders-header">

                <div>
                    <h1>My Orders</h1>
                    <p>
                        View your previous orders and their status.
                    </p>
                </div>

                <button
                    className="back-home-button"
                    onClick={() => navigate("/")}
                >
                    ← Back to Home
                </button>

            </div>

            {loading && (
                <div className="orders-message">
                    <p>Loading your orders...</p>
                </div>
            )}

            {error && (
                <div className="orders-message error-message">
                    <p>{error}</p>
                </div>
            )}

            {!loading && !error && orders.length === 0 && (
                <div className="empty-orders">

                    <h2>No Orders Yet</h2>

                    <p>
                        You haven't placed any orders yet.
                    </p>

                    <button
                        onClick={() => navigate("/")}
                    >
                        Start Shopping
                    </button>

                </div>
            )}

            {!loading && !error && orders.length > 0 && (
                <div className="orders-container">

                    {orders.map((order) => (

                        <div
                            className="order-card"
                            key={order._id}
                        >

                            <div className="order-card-header">

                                <div>
                                    <p className="order-label">
                                        Order ID
                                    </p>

                                    <h3>
                                        #{order._id}
                                    </h3>
                                </div>

                                <span
                                    className={`order-status ${getStatusClass(
                                        order.status
                                    )}`}
                                >
                                    {order.status}
                                </span>

                            </div>

                            <div className="order-date">
                                Ordered on {formatDate(order.createdAt)}
                            </div>

                            <div className="order-products">

                                {order.items.map((item) => (

                                    <div
                                        className="order-product"
                                        key={item.product}
                                    >

                                        <div className="product-details">

                                            <h3>
                                                {item.name}
                                            </h3>

                                            <p>
                                                ₹{item.price} ×{" "}
                                                {item.quantity}
                                            </p>

                                        </div>

                                        <strong>
                                            ₹{item.price * item.quantity}
                                        </strong>

                                    </div>

                                ))}

                            </div>

                            <div className="order-address">

                                <h3>
                                    Shipping Address
                                </h3>

                                <p>
                                    {order.shippingAddress.address}
                                </p>

                                <p>
                                    {order.shippingAddress.city} -{" "}
                                    {order.shippingAddress.pincode}
                                </p>

                            </div>

                            <div className="order-footer">

                                <div>
                                    <span>
                                        Total Amount
                                    </span>

                                    <strong>
                                        ₹{order.totalAmount}
                                    </strong>
                                </div>

                            </div>

                        </div>

                    ))}

                </div>
            )}

        </div>
    );
}

export default MyOrders;