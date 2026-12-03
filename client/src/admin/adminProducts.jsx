import React, { useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/authSlice";
import { getProducts } from "../redux/productSlice";
import "./AdminProducts.css";   
import "./AdminDashboard.css"; // Reuse the same CSS for layout and sidebar
import "./AdminProductForm.css";
import AdminProductForm from "./adminProductForm";
import EditProductForm from "./editProductForm"; 
import { deleteProduct } from "../services/adminProductService";// Additional CSS for product form modal

const AdminProducts = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user } = useSelector((state) => state.auth);
    const [showProductForm,setShowProductForm] = useState(false);
    const[selectedProduct,setSelectedProduct] = useState(null);

    const {
        products,
        loading,
        error,
    } = useSelector((state) => state.products);

    // Fetch products when this page loads
    useEffect(() => {
        dispatch(getProducts());
    }, [dispatch]);

    // Logout function
    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    console.log(
    "Product image details:",
    JSON.stringify(
        products.map((product) => ({
            name: product.name,
            image: product.image,
        })),
        null,
        2
    )
);   

    return (
        <div className="admin-layout">

            {/* Sidebar */}
            <aside className="admin-sidebar">

                <div className="admin-logo">
                    <h2>Hari's DumKart</h2>
                    <span>Admin Panel</span>
                </div>

                <nav className="admin-nav">

                    <button
                        className="admin-nav-item"
                        onClick={() => navigate("/admin")}
                    >
                        Dashboard
                    </button>

                    <button className="admin-nav-item active">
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

                    <button
                        className="admin-nav-item"
                        onClick={() => navigate("/")}
                    >
                        Back to Store
                    </button>

                    <button
                        className="admin-nav-item logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </aside>

            {/* Main Content */}
            <main className="admin-main">

                {/* Header */}
                <header className="admin-header">

                    <div>
                        <h1>Products Management</h1>
                        <p>Manage all your store products</p>
                    </div>

                    <div className="admin-profile">

                        <div className="admin-avatar">
                            {(user?.name || "A")
                                .charAt(0)
                                .toUpperCase()}
                        </div>

                        <div>
                            <h4>{user?.name}</h4>
                            <span>Administrator</span>
                        </div>

                    </div>

                </header>

                {/* Product Section */}
                <section className="admin-products-section">

                    <div className="products-toolbar">

                        <div>
                            <h2>All Products</h2>

                            <p>
                                Total products: {products?.length || 0}
                            </p>
                        </div>

                        <button
                            className="add-product-button"
                            onClick={() => setShowProductForm(true)}
                        >
                            + Add Product
                        </button>

                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="admin-loading">
                            Loading products...
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div className="admin-error">
                            {error}
                        </div>
                    )}

                    {/* Empty Products */}
                    {!loading && !error && products?.length === 0 && (
                        <div className="admin-empty">
                            <h3>No products found</h3>
                            <p>There are currently no products in your store.</p>
                        </div>
                    )}

                    {/* Products Table */}
                    {!loading && products?.length > 0 && (

                        <div className="admin-products-table-container">

                            <table className="admin-products-table">

                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Product Name</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {products.map((product) => (

                                        <tr key={product._id}>

                                            {/* Product Image */}
                                            {/* Product Image */}
<td>
    <img
        src={
            !product.image
                ? "https://placehold.co/80x80"
                : product.image.startsWith("http")
                    ? product.image
                    : `http://localhost:5000/${product.image.replace(/^\/+/, "")}`
        }
        alt={product.name}
        className="admin-product-image"
        onError={(e) => {
            e.currentTarget.src = "https://placehold.co/80x80";
        }}
    />
</td>

                                            {/* Name */}
                                            <td className="product-name-cell">
                                                {product.name}
                                            </td>

                                            {/* Category */}
                                            <td>
                                                {product.category || "Uncategorized"}
                                            </td>

                                            {/* Price */}
                                            <td>
                                                ₹{Number(product.price).toLocaleString("en-IN")}
                                            </td>

                                            {/* Stock */}
                                            <td>
                                                {product.stock}
                                            </td>

                                            {/* Stock Status */}
                                            <td>

                                                <span
                                                    className={`stock-status ${
                                                        product.stock > 0
                                                            ? "in-stock"
                                                            : "out-of-stock"
                                                    }`}
                                                >
                                                    {product.stock > 0
                                                        ? "In Stock"
                                                        : "Out of Stock"}
                                                </span>

                                            </td>

                                            {/* Actions */}
                                            <td>

                                                <div className="product-actions">

                                                    <button
                                                         className="edit-product-button"
                                                         onClick={() => setSelectedProduct(product)}>

                                                            Edit
                                                    </button>

                                                    <button
                                                        className="delete-product-button"
                                                        onClick={async () => {
                                                        const confirmDelete = window.confirm(
                                                        `Are you sure you want to delete ${product.name}?`);
                                                        if (confirmDelete) {
                                                            try {
                                                                await deleteProduct(product._id);
                                                                alert("Product deleted successfully!");
                                                                dispatch(getProducts());
                                                            } catch (error) {
    console.error("Delete Product Error:", error);

    console.log("Response Status:", error.response?.status);
    console.log("Response Data:", error.response?.data);

    alert(
        error.response?.data?.message ||
        error.message ||
        "Failed to delete product"
    );
}
        }
    }}
>
    Delete
</button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>
                {showProductForm && (
                   <AdminProductForm
                        onClose={() => setShowProductForm(false)}
                        onProductAdded={() => {
                            dispatch(getProducts());
                            setShowProductForm(false);
                        }}
                    />
                )}
                {selectedProduct && (
    <EditProductForm
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onProductUpdated={() => {
            dispatch(getProducts());
            setSelectedProduct(null);
        }}
    />
)}
            </main>

        </div>
    );
};

export default AdminProducts;