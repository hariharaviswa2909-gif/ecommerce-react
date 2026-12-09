
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/authSlice";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error, user } = useSelector(
        (state) => state.auth
    );

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    const handleLogin = (e) => {
        e.preventDefault();

        if (!email || !password) {
            return;
        }

        dispatch(login({ email, password }));
    };

    return (
        <div className="login-page">

            <div className="auth-wrapper">

                {/* LEFT BRANDING SECTION */}
                <div className="auth-banner">
                    <Link to="/" className="auth-logo">
                        Ess<span>cart.</span>
                    </Link>

                    <div className="auth-banner-content">
                        <span className="auth-tagline">
                            YOUR SHOPPING DESTINATION
                        </span>

                        <h1>
                            Shopping made
                            <br />
                            simple & <span>special.</span>
                        </h1>

                        <p>
                            Discover products you love and enjoy
                            a seamless shopping experience with Esscart.
                        </p>

                        <div className="auth-banner-icon">
                            🛍️
                        </div>
                    </div>

                    <p className="auth-banner-footer">
                        © {new Date().getFullYear()} Esscart
                    </p>
                </div>

                {/* RIGHT LOGIN SECTION */}
                <div className="login-container">

                    <div className="login-heading">
                        <span className="login-welcome">
                            WELCOME BACK
                        </span>

                        <h2>Sign in to Esscart</h2>

                        <p>
                            Enter your details to access your account.
                        </p>
                    </div>

                    <form
                        className="login-form"
                        onSubmit={handleLogin}
                    >

                        <div className="login-field">
                            <label>Email Address</label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="you@example.com"
                                required
                            />
                        </div>

                        <div className="login-field">
                            <label>Password</label>

                            <div className="password-wrapper">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    placeholder="Enter your password"
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <p className="login-error">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="login-submit-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>

                    <div className="login-register-link">
                        <p>
                            Don't have an account?
                            {" "}
                            <Link to="/register">
                                Create Account
                            </Link>
                        </p>
                    </div>

                    <div className="login-back-home">
                        <Link to="/">
                            ← Back to Home
                        </Link>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Login;
