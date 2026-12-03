
import React, { useState } from "react";
import "./AdminProductForm.css";
import { createProduct } from "../services/adminProductService";



const AdminProductForm = ({ onClose, onProductAdded }) => {

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Handle text input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle image selection
    const handleImageChange = (e) => {
        const selectedImage = e.target.files[0];

        if (!selectedImage) return;

        if (!selectedImage.type.startsWith("image/")) {
            setError("Please select a valid image file.");
            return;
        }

        if (selectedImage.size > 5 * 1024 * 1024) {
            setError("Image size should be less than 5MB.");
            return;
        }

        setError("");
        setImage(selectedImage);
        setPreview(URL.createObjectURL(selectedImage));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!image) {
            setError("Please select an image.");
            return;
        }

        try {
            setLoading(true);

            const productData = new FormData();

            const {
                name,
                description,
                price,
                category,
                stock,
            } = formData;

            productData.append("name", name);
            productData.append("description", description);
            productData.append("price", price);
            productData.append("category", category);
            productData.append("stock", stock);
            productData.append("image", image);

            // Temporary placeholder
            const response = await createProduct(productData);
            console.log("Product added:", response);

            alert("Product added successfully!");
            onProductAdded();
            onClose();

        } catch (error) {
            console.error("Error adding product:", error);
            setError("Failed to add product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="product-modal-overlay">

            <div className="product-modal">

                <div className="product-modal-header">

                    <div>
                        <h2>Add New Product</h2>
                        <p>Enter product information below</p>
                    </div>

                    <button
                        type="button"
                        className="modal-close-button"
                        onClick={onClose}
                    >
                        ✕
                    </button>

                </div>

                {error && (
                    <div className="product-form-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="product-form-grid">

                        <div className="form-group">
                            <label>Product Name *</label>

                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter product name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Category *</label>

                            <input
                                type="text"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                placeholder="Enter category"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Price (₹) *</label>

                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Enter price"
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Stock Quantity *</label>

                            <input
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                placeholder="Enter quantity"
                                min="0"
                                step="1"
                                required
                            />
                        </div>

                    </div>

                    <div className="form-group">
                        <label>Description *</label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter product description"
                            rows="4"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Product Image *</label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            required
                        />

                        {preview && (
                            <div className="image-preview-container">

                                <img
                                    src={preview}
                                    alt="Product preview"
                                    className="product-image-preview"
                                />

                                <button
                                    type="button"
                                    className="remove-image-button"
                                    onClick={() => {
                                        setImage(null);
                                        setPreview(null);
                                    }}
                                >
                                    Remove Image
                                </button>

                            </div>
                        )}
                    </div>

                    <div className="product-form-actions">

                        <button
                            type="button"
                            className="cancel-product-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-product-button"
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Product"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default AdminProductForm;
