
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/authSlice";
import {
    fetchDashboardStats,
    fetchRecentOrders
} from "../redux/adminSlice";
import "./AdminDashboard.css";

const AdminDashboard = () => {
    const {
        user
    } = useSelector((state) => state.auth);

    const {
        stats,
        loading,
        error,
        recentOrders,
        recentOrdersLoading,
        recentOrdersError
    } = useSelector((state) => state.admin);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchDashboardStats());
        dispatch(fetchRecentOrders());
    }, [dispatch]);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <div className="admin-layout">

            {/* Sidebar */}
            <aside className="admin-sidebar">

                <div className="admin-logo">
                    <h2>Esscart</h2>
                    <span>Admin Panel</span>
                </div>

                <nav className="admin-nav">

                    <button
                        className="admin-nav-item active"
                        onClick={() => navigate("/admin")}
                    >
                        <span>📊</span> Dashboard
                    </button>

                    <button
                        className="admin-nav-item"
                        onClick={() => navigate("/admin/products")}
                    >
                        <span>📦</span> Products
                    </button>

                    <button
                        className="admin-nav-item"
                        onClick={() => navigate("/admin/users")}
                    >
                        <span>👥</span> Users
                    </button>

                    <button
                        className="admin-nav-item"
                        onClick={() => navigate("/admin/orders")}
                    >
                        <span>🛒</span> Orders
                    </button>

                    <button
                        className="admin-nav-item"
                        onClick={() => navigate("/admin/settings")}
                    >
                        <span>⚙️</span> Settings
                    </button>

                </nav>

                <div className="admin-sidebar-bottom">

                    <button
                        className="admin-nav-item"
                        onClick={() => navigate("/")}
                    >
                        <span>🏠</span> Back to Store
                    </button>

                    <button
                        className="admin-nav-item logout-button"
                        onClick={handleLogout}
                    >
                        <span>↪</span> Logout
                    </button>

                </div>

            </aside>

            {/* Main Content */}
            <main className="admin-main">

                <header className="admin-header">

                    <div>
                        <h1>Dashboard</h1>
                        <p>
                            Welcome, {user?.name || "Admin"} to your admin panel
                        </p>
                    </div>

                    <div className="admin-profile">

                        <div className="admin-avatar">
                            {(user?.name || "A").charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <h4>{user?.name || "Admin"}</h4>
                            <span>Administrator</span>
                        </div>

                    </div>

                </header>

                {error && (
                    <div className="admin-error">
                        {error}
                    </div>
                )}

                {/* Statistics */}
                <section className="admin-stats">

                    <div className="admin-stat-card">
                        <div className="stat-icon products-icon">📦</div>
                        <div>
                            <p>Total Products</p>
                            <h2>
                                {loading ? "Loading..." : stats?.totalProducts ?? 0}
                            </h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="stat-icon orders-icon">🛒</div>
                        <div>
                            <p>Total Orders</p>
                            <h2>
                                {loading ? "Loading..." : stats?.totalOrders ?? 0}
                            </h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="stat-icon users-icon">👥</div>
                        <div>
                            <p>Total Users</p>
                            <h2>
                                {loading ? "Loading..." : stats?.totalUsers ?? 0}
                            </h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="stat-icon revenue-icon">💰</div>
                        <div>
                            <p>Total Revenue</p>
                            <h2>
                                {loading
                                    ? "Loading..."
                                    : `₹${Number(stats?.totalRevenue || 0).toFixed(2)}`
                                }
                            </h2>
                        </div>
                    </div>

                </section>

                {/* Dashboard Content */}
                <section className="admin-content">

                    {/* Recent Orders */}
                    <div className="admin-panel recent-orders-panel">

                        <div className="panel-header">
                            <h2>Recent Orders</h2>

                            <button
                                className="view-all-button"
                                onClick={() => navigate("/admin/orders")}
                            >
                                View All
                            </button>
                        </div>

                        {recentOrdersLoading ? (
                            <p className="recent-orders-message">
                                Loading recent orders...
                            </p>
                        ) : recentOrdersError ? (
                            <p className="recent-orders-message error-text">
                                {recentOrdersError}
                            </p>
                        ) : !recentOrders || recentOrders.length === 0 ? (
                            <div className="empty-dashboard">
                                <span>🛍️</span>
                                <p>No orders found.</p>
                            </div>
                        ) : (

                            <div className="recent-orders-table-wrapper">

                                <table className="recent-orders-table">

                                    <thead>
                                        <tr>
                                            <th>Order ID</th>
                                            <th>Customer</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {recentOrders.map((order) => (

                                            <tr key={order._id}>

                                                <td>
                                                    #{order._id.slice(-6).toUpperCase()}
                                                </td>

                                                <td>
                                                    {order.user?.name || "Unknown"}
                                                </td>

                                                <td>
                                                    ₹{Number(order.totalAmount || 0).toFixed(2)}
                                                </td>

                                                <td>
                                                    <span className={`order-status-badge ${order.status?.toLowerCase()}`}>
                                                        {order.status}
                                                    </span>
                                                </td>

                                                <td>
                                                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                                                </td>

                                            </tr>

                                        ))}
                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>

                    {/* Quick Actions */}
                    <div className="admin-panel">

                        <div className="panel-header">
                            <h2>Quick Actions</h2>
                        </div>

                        <div className="quick-actions">

                            <button
                                className="quick-action"
                                onClick={() => navigate("/admin/products")}
                            >
                                <span>➕</span> Manage Products
                            </button>

                            <button
                                className="quick-action"
                                onClick={() => navigate("/admin/orders")}
                            >
                                <span>📋</span> Manage Orders
                            </button>

                            <button
                                className="quick-action"
                                onClick={() => navigate("/admin/users")}
                            >
                                <span>👤</span> View Users
                            </button>

                            <button
                                className="quick-action"
                                onClick={() => navigate("/admin/settings")}
                            >
                                <span>⚙️</span> Admin Settings
                            </button>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
};

export default AdminDashboard;
