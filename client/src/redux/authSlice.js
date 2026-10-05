import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as authService from "../services/authService";

const initialState = {
    user: JSON.parse(
        localStorage.getItem("user")
    ) || null,
    token:
        localStorage.getItem("token"),
    loading : false,
    error: null,
};

export const login= createAsyncThunk(
    "auth/login",

    async (userData, thunkAPI) => {
        try {
            return await authService.login(userData);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response.data.message 
            );
        }
    }
);

const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {
        logout:(state) => {
            state.user=null;
            state.token = null;
            localStorage.removeItem("token");
            localStorage.removeItem("user");        
        }
    },
    extraReducers: (builder) => {
        builder

        .addCase(login.pending, (state) => {
                state.loading=true;
                state.error = null;
        })

        .addCase(login.fulfilled, (state,action) => {
            state.loading = false;
            state.user=action.payload.user;
            state.token= action.payload.token;

            localStorage.setItem(
                "token",
                action.payload.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(action.payload.user)
            );
        })

        .addCase(login.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })

        .addCase(getProfile.pending, (state) => {
            state.loading = true;
            state.error = null;
        })

        .addCase(getProfile.fulfilled, (state,action) => {
            state.loading = false;
            state.user = action.payload.user;
        })

        .addCase(getProfile.rejected, (state,action) => {
            state.loading = false;
            state.error = action.payload;
        })
    },

});

export const { logout } = authSlice.actions;

export default authSlice.reducer;

export const getProfile = createAsyncThunk(
    "auth/getProfile",

    async(_, thunkAPI) => {
        try {
            return await authService.getProfile();

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Failed to get profile"
            );
        }
    }
);