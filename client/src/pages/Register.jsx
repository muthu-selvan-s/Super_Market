
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { logApiError } from "../api/axios";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data } = await api.post("/api/auth/register", {
                name,
                email,
                password
            });

            if (!data.success) {
                alert(data.message || "Registration failed");
                return;
            }

            alert("Registration successful!");

            navigate("/login");

        } catch (error) {
            logApiError("Registration request failed:", error);
            alert(
                error.response?.data?.message ||
                "Server connection failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={handleRegister}
                className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
            >
                <h1 className="text-3xl font-bold text-green-600 text-center mb-6">
                    Create Account
                </h1>

                <label className="block mb-2 font-medium">
                    Full Name
                </label>

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <label className="block mb-2 font-medium">
                    Email
                </label>

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <label className="block mb-2 font-medium">
                    Password
                </label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    minLength={6}
                    required
                    className="w-full border p-3 rounded-lg mb-5"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 text-white p-3 rounded-lg hover:bg-green-700"
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <p className="text-center mt-5">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-green-600 font-bold"
                    >
                        Login
                    </Link>
                </p>

            </form>

        </div>
    );
}

export default Register;
