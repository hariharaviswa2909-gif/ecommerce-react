import React,{ useEffect } from "react";
import { useSelector,useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/authSlice";
import "./AdminDashboard.css";
import { fetchDashboardStats } from "../redux/adminSlice";

const AdminDashboard = () => {
    const {user} = useSelector((state) => state.auth);

    const { stats, loading, error } = useSelector((state) => state.admin);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchDashboardStats());
    }, [dispatch]);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-logo">
                    <h2>Hari's Dumkart</h2>
                    <span>Admin Panel</span>
                </div>

                <nav className="admin-nav">
                    <button className="admin-nav-item active">
                        Dashboard
                    </button>
                    <button className="admin-nav-item"
                        onClick={() => navigate("/admin/products")}>
                        Products    
                    </button>
                    <button className="admin-nav-item">
                        Users
                    </button>
                    <button className="admin-nav-item">
                        Orders
                    </button>
                </nav>

                <div className="admin-sidebar-bottom">
                    <button className ="admin-nav-item" 
                    onClick={() => navigate("/")}>
                        Back to Store
                    </button>
                    <button className="admin-nav-item logout-button" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="admin-main">
                {/* Header */}
                <header className="admin-header">
                    <div>
                        <h1>Dashboard</h1>
                        <p>welcome, {user?.name} to your admin panel</p>
                    </div>

                    <div className="admin-profile">
                        <div classnmae ="admin-avatar">
                            {user?.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <h4>{user?.name}</h4>
                            <span>Administartor</span>
                        </div>
                    </div>
                </header>

                {error && (<div className="admin-error">{error}</div>)}

                {/* Statistics Cards */}
                <section className="admin-stats">

                    <div className="admin-stat-card">
                        <div className="stat-icon products-icon">
                            📦
                        </div>

                        <div>
                            <p>Total Products</p>
                            <h2>{loading ? "Loading..." : stats.totalProducts}</h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="stat-icon orders-icon">
                            🛒
                        </div>

                        <div>
                            <p>Total Orders</p>
                            <h2>{loading ? "Loading..." : stats.totalOrders}</h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="stat-icon users-icon">
                            👥
                        </div>

                        <div>
                            <p>Total Users</p>
                            <h2>{loading ? "Loading..." : stats.totalUsers}</h2>
                        </div>
                    </div>

                    <div className="admin-stat-card">
                        <div className="stat-icon revenue-icon">
                            💰
                        </div>

                        <div>
                            <p>Total Revenue</p>
                            <h2>{loading ? "Loading..." : `$${stats.totalRevenue.toFixed(2)}`}</h2>
                        </div>
                    </div>

                </section>

                {/* Dashboard Content */}
                <section className="admin-content">

                    <div className="admin-panel">

                        <div className="panel-header">
                            <h2>Recent Orders</h2>

                            <button className="view-all-button">
                                View All
                            </button>
                        </div>

                        <div className="empty-dashboard">
                            <span>🛍️</span>
                            <p>Order analytics will appear here.</p>
                        </div>

                    </div>

                    <div className="admin-panel">

                        <div className="panel-header">
                            <h2>Quick Actions</h2>
                        </div>

                        <div className="quick-actions">

                            <button className="quick-action">
                                <span>➕</span>
                                Add Product
                            </button>

                            <button className="quick-action">
                                <span>📋</span>
                                Manage Orders
                            </button>

                            <button className="quick-action">
                                <span>👤</span>
                                View Users
                            </button>

                        </div>

                    </div>

                </section>

            </main>

        </div>
    );
};

export default  AdminDashboard;