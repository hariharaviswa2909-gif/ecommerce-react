import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { register as registerUser } from "../services/authService";

const Register = () => {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try{
            await registerUser(data);

            toast.success("Registration Successful");
            navigate("/login");
        } catch (error) {
            const message = error.response?.data?.message || "registration failed";

            toast.error (message);
        }
    };

    return (
        <div>
            <h1> Create Account</h1>
            <form onSubmit={handleSubmit(onSubmit)}></form>
        </div>
    )
}