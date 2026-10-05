import React , { useEffect, useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { login } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
    const [email,setEmail] = useState("");
    const [password,setPassword]= useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error,user } = useSelector(
        (state) => state.auth
);
    useEffect(() => {
        if (user) {
            navigate ("/");
        }
    }, [user, navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();

        dispatch(
            login({
                email,
                password
            })
        );

    };
    return (
    <div className="login-page">

        <div className="login-container">

            <h1>Login</h1>

            <form
                className="login-form"
                onSubmit={handleLogin}
            >

                <label>Email</label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    placeholder="Enter your email"
                />

                <label>Password</label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    placeholder="Enter your password"
                />

                {error && (
                    <p className="login-error">
                        {error}
                    </p>
                )}

                <button type="submit">
                    Login
                </button>

            </form>

        </div>

    </div>
);
};
export default Login;