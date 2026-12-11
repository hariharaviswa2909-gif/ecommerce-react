import api from "../api/axios";

export const createPaymentOrder = async (orderData) => {
    const response = await api.post("/orders/payment", orderData);

    return response.data;
}   

export const verifyPayment = async (paymentData) => {
    const response = await api.post("/orders/verify-payment", paymentData);
    return response.data;
}

export const createOrder = async (orderData) => {
    const response = await api.post("/orders", orderData);

    return response.data;
};

export const getMyOrders = async () => {
    const response = await api.get("/orders/my-orders");

    return response.data;
}