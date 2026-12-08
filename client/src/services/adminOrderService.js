import api from "../api/axios";

export const updateOrderStatus = async (orderId, status) => {
    console.log("Order ID:", orderId);
    console.log("Status being sent:", status);

    const response = await api.patch(
        `/orders/${orderId}/status`,
        {
            status: status,
        }
    );

    return response.data;
};