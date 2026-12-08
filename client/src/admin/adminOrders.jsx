
import { useEffect, useState } from "react";
import axios from "../api/axios";
import "./AdminOrders.css";
import { updateOrderStatus } from "../services/adminOrderService";

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [updatingStatus, setUpdatingStatus] = useState(false);
    const [statusError, setstatusError] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get("/orders/admin/all");
            setOrders(response.data.orders);
        } catch (error) {
            console.error("Fetch Orders Error:", error);
            setError(
                error.response?.data?.message ||
                "Failed to fetch orders"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusChange = async (newStatus) => {
        try {
            setUpdatingStatus(true);
            setstatusError("");
            console.log("New Status Selected:", newStatus);

            const response = await updateOrderStatus(
                selectedOrder._id,
                newStatus 
            );
            setOrders((previousOrders) =>
            previousOrders.map((order) =>
                order._id === selectedOrder._id
                    ? response.order
                    : order
            )
        );

        setSelectedOrder(response.order);
        } catch (error) {
            console.error("Update Order Status Error:", error);
            setstatusError(
                error.response?.data?.message ||
                "Failed to update order status"
            );
        } finally {
            setUpdatingStatus(false);
        }
    };


    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        (order) => order.status === "Pending"
    ).length;

    const processingOrders = orders.filter(
        (order) => order.status === "Processing"
    ).length;

    const shippedOrders = orders.filter(
        (order) => order.status === "Shipped"
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.status === "Delivered"
    ).length;

    if (loading) {
        return <div className="admin-loading">Loading orders...</div>;
    }

    if (error) {
        return <div className="admin-error">{error}</div>;
    }

    return (
        <div className="admin-orders-page">

            <div className="admin-orders-header">
                <div>
                    <h1>Orders Management</h1>
                    <p>Manage and track customer orders</p>
                </div>

                <button onClick={fetchOrders}>
                    Refresh Orders
                </button>
            </div>

            {/* Statistics */}
            <div className="order-stats-grid">
                <div className="order-stat-card">
                    <h3>Total Orders</h3>
                    <h2>{totalOrders}</h2>
                </div>

                <div className="order-stat-card">
                    <h3>Pending</h3>
                    <h2>{pendingOrders}</h2>
                </div>

                <div className="order-stat-card">
                    <h3>Processing</h3>
                    <h2>{processingOrders}</h2>
                </div>

                <div className="order-stat-card">
                    <h3>Shipped</h3>
                    <h2>{shippedOrders}</h2>
                </div>

                <div className="order-stat-card">
                    <h3>Delivered</h3>
                    <h2>{deliveredOrders}</h2>
                </div>
            </div>

            {/* Orders Table */}
            <div className="admin-orders-table-container">
                <table className="admin-orders-table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Items</th>
                            <th>Total Amount</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="no-orders">
                                    No orders found
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => (
                                <tr key={order._id}>
                                    <td>
                                        #{order._id.slice(-6).toUpperCase()}
                                    </td>

                                    <td>
                                        <strong>
                                            {order.user?.name || "Unknown"}
                                        </strong>
                                        <small>
                                            {order.user?.email || "No email"}
                                        </small>
                                    </td>

                                    <td>
                                        {new Date(
                                            order.createdAt
                                        ).toLocaleDateString()}
                                    </td>

                                    <td>
                                        {order.items.reduce(
                                            (total, item) =>
                                                total + item.quantity,
                                            0
                                        )}
                                    </td>

                                    <td>
                                        ₹{Number(order.totalAmount).toFixed(2)}
                                    </td>

                                    <td>
                                        <span
                                            className={`order-status ${order.status.toLowerCase()}`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="view-order-btn"
                                            onClick={() =>
                                                setSelectedOrder(order)
                                            }
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Order Details Modal */}
            {selectedOrder && (
                <div
                    className="order-modal-overlay"
                    onClick={() => setSelectedOrder(null)}
                >
                    <div
                        className="order-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="order-modal-header">
                            <div>
                                <h2>Order Details</h2>
                                <p>
                                    Order #
                                    {selectedOrder._id
                                        .slice(-6)
                                        .toUpperCase()}
                                </p>
                            </div>

                            <button
                                className="close-order-modal"
                                onClick={() => setSelectedOrder(null)}
                            >
                                ×
                            </button>
                        </div>

                        <div className="order-modal-body">

                            <div className="order-detail-section">
                                <h3>Customer Information</h3>
                                <p>
                                    <strong>Name:</strong>{" "}
                                    {selectedOrder.user?.name || "Unknown"}
                                </p>
                                <p>
                                    <strong>Email:</strong>{" "}
                                    {selectedOrder.user?.email || "No email"}
                                </p>
                            </div>

                            <div className="order-detail-section">
                                <h3>Shipping Address</h3>
                                <p>{selectedOrder.shippingAddress?.address}</p>
                                <p>
                                    {selectedOrder.shippingAddress?.city}
                                </p>
                                <p>
                                    PIN: {selectedOrder.shippingAddress?.pincode}
                                </p>
                            </div>

                            <div className="order-detail-section">
                                <h3>Purchased Products</h3>

                                <div className="order-items-list">
                                    {selectedOrder.items.map((item, index) => (
                                        <div
                                            className="order-item"
                                            key={item.product || index}
                                        >
                                            <div>
                                                <strong>{item.name}</strong>
                                                <p>
                                                    ₹{Number(item.price).toFixed(2)}
                                                    {" × "}
                                                    {item.quantity}
                                                </p>
                                            </div>

                                            <strong>
                                                ₹{(
                                                    Number(item.price) *
                                                    item.quantity
                                                ).toFixed(2)}
                                            </strong>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="order-detail-total">
                                <span>Total Amount</span>
                                <strong>
                                    ₹{Number(
                                        selectedOrder.totalAmount
                                    ).toFixed(2)}
                                </strong>
                            </div>

                            <div className="order-detail-section">
    <h3>Update Order Status</h3>

    <select
        value={selectedOrder.status}
        onChange={(e) => handleStatusChange(e.target.value)}
        disabled={updatingStatus}
        className="order-status-select"
    >
        <option value="Pending">Pending</option>
        <option value="Processing">Processing</option>
        <option value="Shipped">Shipped</option>
        <option value="Delivered">Delivered</option>
        <option value="Cancelled">Cancelled</option>
    </select>

    {updatingStatus && (
        <p className="status-updating">
            Updating order status...
        </p>
    )}

    {statusError && (
        <p className="status-error">
            {statusError}
        </p>
    )}
</div>

                            <p className="order-created-date">
                                Placed on:{" "}
                                {new Date(
                                    selectedOrder.createdAt
                                ).toLocaleString()}
                            </p>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminOrders;
