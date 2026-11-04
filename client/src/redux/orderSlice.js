import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as orderService from "../services/orderService";

const initialState = {
    orders: [],
    loading: false,
    error: null,
};

export const getMyOrders = createAsyncThunk(
    "orders/getMyOrders",
    async (_, thunkAPI) => {
        try {
            return await orderService.getMyOrders();
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch orders"
            );
        }
    }
);

const orderSlice = createSlice({
    name: "orders",

    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(getMyOrders.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getMyOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload.orders;
            })

            .addCase(getMyOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export default orderSlice.reducer;