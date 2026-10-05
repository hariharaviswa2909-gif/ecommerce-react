import axios from "axios";
import api from "../api/axios";


export const register = async (userData) => {
    const response = await api.post(
        "/users/register",
        userData
    );

    return response.data;
};

export const login = async (userData) => {
    const response = await api.post(
        "/users/login",
        userData
    );

    return response.data;
};

export const getProfile = async (token) => {
    const response = await api.get(
        "/users/profile",
    );

    return response.data;
};
