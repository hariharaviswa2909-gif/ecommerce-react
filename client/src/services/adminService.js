import api from "../api/axios";

export const getDashboardStats = async () => {
    try {
        const response = await api.get("/admin/stats");

        return response.data;
    } catch (error) {
        throw error;
    }
};