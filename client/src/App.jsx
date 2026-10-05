import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/home";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Cart from "./pages/cart.jsx";
import Checkout from "./pages/Checkout.jsx";

function App() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>} />

                <Route path="/login" element={<Login />} />

                <Route path="/cart" element={
                    <ProtectedRoute>
                        <Cart />
                    </ProtectedRoute>
                } />

                <Route path="/checkout" element={
                    <ProtectedRoute>
                        <Checkout />
                    </ProtectedRoute>
                } />

            </Routes>

        </BrowserRouter>
    );
}

export default App;