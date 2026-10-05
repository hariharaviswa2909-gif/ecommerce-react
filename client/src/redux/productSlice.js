import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as productService from "../services/productService";

const initialState = {
    products :[],
    loading : false,
    error : null,
};

export const getProducts = createAsyncThunk (
    "products/getProducts",
    async (_, thunkAPI) => {
        try {
            return await productService.getProducts();
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch products"
            );
        }
    }
);

const productSlice = createSlice({
    name: "products",

    initialState,
    extraReducers: (builder) => {
    builder

        .addCase(
            getProducts.pending,
            (state) => {
                state.loading = true;
                state.error = null;
            }
        )
        .addCase(
            getProducts.fulfilled,
            (state,action) => {
                state.loading = false;
                state.products = action.payload.products;
            }
        )

        .addCase(
            getProducts.rejected,
            (state,action) => {
                state.loading =false;
                state.error = action.payload; 
            }
        );
    }
});

export default productSlice.reducer;