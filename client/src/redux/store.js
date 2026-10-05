import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import productReducer from "./productSlice";
import cartReducer from "./cartSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productReducer,
        cart: cartReducer,
    },
});


// Save cart to localStorage whenever Redux state changes
store.subscribe(() => {
    const cartState = store.getState().cart;

    localStorage.setItem(
        "cart",
        JSON.stringify(cartState.items)
    );
});