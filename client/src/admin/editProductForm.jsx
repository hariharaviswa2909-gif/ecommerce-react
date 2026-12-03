import { useState } from "react";
import { updateProduct } from "../services/adminProductService";
import "./AdminProductForm.css";

const EditProductForm = ({ product, onClose, onProductUpdated }) => {
    const [formData, setFormData] = useState({
        name: product.name || "",
        description: product.description || "",
        price: product.price || "",
        category: product.category || "",
        stock: product.stock || 0,
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(
        product.image
            ? product.image.startsWith("http")
                ? product.image
                : `http://localhost:5000/${product.image.replace(/^\/+/, "")}`
            : ""
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleImageChange = (e) => {
        const selectedImage = e.target.files[0];

        if (!selectedImage) return;

        if (!selectedImage.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }

        if (selectedImage.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5MB.");
            return;
        }

        setError("");
        setImage(selectedImage);
        setPreview(URL.createObjectURL(selectedImage));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (
            !formData.name.trim() ||
            !formData.description.trim() ||
            !formData.category.trim() ||
            formData.price === "" ||
            formData.stock === ""
        ) {
            setError("Please fill in all required fields.");
            return;
        }

        if (Number(formData.price) < 0 || Number(formData.stock) < 0) {
            setError("Price and stock cannot be negative.");
            return;
        }

        const productData = new FormData();

        productData.append("name", formData.name);
        productData.append("description", formData.description);
        productData.append("price", formData.price);
        productData.append("category", formData.category);
        productData.append("stock", formData.stock);

        if (image) {
            productData.append("image", image);
        }

        try {
            setLoading(true);

            await updateProduct(product._id, productData);

            alert("Product updated successfully!");

            onProductUpdated();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update product."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="product-form-overlay">
            <div className="product-form-container">

                <div className="product-form-header">
                    <h2>Edit Product</h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="close-form-button"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label>Price</label>
                            <input
                                type="number"
                                name="price"
                                min="0"
                                value={formData.price}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Stock</label>
                            <input
                                type="number"
                                name="stock"
                                min="0"
                                value={formData.stock}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <input
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Product Image (Optional)</label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                        />

                        {preview && (
                            <div className="image-preview">
                                <img
                                    src={preview}
                                    alt="Product preview"
                                />
                            </div>
                        )}
                    </div>

                    {error && (
                        <p className="form-error">{error}</p>
                    )}

                    <div className="form-actions">

                        <button
                            type="button"
                            onClick={onClose}
                            className="cancel-button"
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="submit-button"
                            disabled={loading}
                        >
                            {loading ? "Updating..." : "Update Product"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};

export default EditProductForm;