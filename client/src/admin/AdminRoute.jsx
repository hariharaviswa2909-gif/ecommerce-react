import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
    const { user, token } = useSelector((state) => state.auth);

    if (!token) {
        return <Navigate to="/login" replace />;
    }
    if (!user || user.role !== "admin") {
        return <Navigate to="/" replace />;
    }
    return children;
};

export default AdminRoute;