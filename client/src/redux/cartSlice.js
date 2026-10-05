import { createSlice } from "@reduxjs/toolkit";

const savedCart = localStorage.getItem("cart");

const initialState = {
    items: savedCart ? JSON.parse(savedCart) : [],
};


const cartSlice = createSlice({
    initialState,
    name : "cart",

    reducers: {
        addToCart: (state,action) => {
            const product=action.payload;

            const existingProduct = state.items.find(
                (item) => item._id === product._id
            );

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                state.items.push({
                    ...product,
                    quantity: 1,
                });
            }
        },

        increaseQuantity: (state, action) => {
        const item = state.items.find(
            (item) => item._id === action.payload
        );

        if (item) {
            item.quantity += 1;
        }
    },

    decreaseQuantity: (state, action) => {
        const item = state.items.find(
            (item) => item._id === action.payload
        );

        if (item && item.quantity > 1) {
            item.quantity -= 1;
        }
    },

        removeFromCart : (state,action) => {
            state.items = state.items.filter(
                (item) => item._id !== action.payload
            );
        },

        clearCart: (state) => {
            state.items =[];
        },
    },
});

export const {
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;