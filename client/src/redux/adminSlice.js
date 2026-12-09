
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getDashboardStats } from "../services/adminService";
import api from "../api/axios";

// Fetch dashboard statistics
export const fetchDashboardStats = createAsyncThunk(
    "admin/fetchDashboardStats",
    async (_, { rejectWithValue }) => {
        try {
            const stats = await getDashboardStats();
            return stats;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);

// Fetch latest orders
export const fetchRecentOrders = createAsyncThunk(
    "admin/fetchRecentOrders",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/orders/admin/all");

            const orders = Array.isArray(response.data)
                ? response.data
                : response.data.orders || [];

            return orders.slice(0, 5);
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);

const adminSlice = createSlice({
    name: "admin",

    initialState: {
        stats: {
            totalProducts: 0,
            totalOrders: 0,
            totalUsers: 0,
            totalRevenue: 0,
        },

        recentOrders: [],
        loading: false,
        error: null,
        recentOrdersLoading: false,
        recentOrdersError: null,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder

            // Dashboard statistics
            .addCase(fetchDashboardStats.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchDashboardStats.fulfilled, (state, action) => {
                state.loading = false;
                state.stats = action.payload;
            })

            .addCase(fetchDashboardStats.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Recent orders
            .addCase(fetchRecentOrders.pending, (state) => {
                state.recentOrdersLoading = true;
                state.recentOrdersError = null;
            })

            .addCase(fetchRecentOrders.fulfilled, (state, action) => {
                state.recentOrdersLoading = false;
                state.recentOrders = action.payload;
            })

            .addCase(fetchRecentOrders.rejected, (state, action) => {
                state.recentOrdersLoading = false;
                state.recentOrdersError = action.payload;
            });
    },
});

export default adminSlice.reducer;
