import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authSlice";
import productReducer from "./productSlice";
import cartReducer from "./cartSlice";
import orderReducer from "./orderSlice";
import adminReducer from "./adminSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productReducer,
        cart: cartReducer,
        orders: orderReducer,
        admin: adminReducer,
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