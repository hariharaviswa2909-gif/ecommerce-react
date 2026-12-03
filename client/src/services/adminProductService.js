import axios from "../api/axios";

export const createProduct = async (productData) => {
    const response = await axios.post(
        "/products", 
        productData );

        return response.data;
};

export const updateProduct = async (productId, productData) => {
    const response = await axios.put(
        `/products/${productId}`,
        productData
    );
    return response.data;
}

export const deleteProduct = async (productId) => {
    const response = await axios.delete(`/products/${productId}`);
    return response.data;
};
