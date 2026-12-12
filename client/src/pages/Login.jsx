
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import socket from "../socket/socket";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!email.trim() || !password) {
            setError("Please enter email and password");
            return;
        }

        try {
            setLoading(true);

            // Authenticate user
            await login(email.trim(), password);

            // Connect Socket.IO after successful login
            socket.connect();

            // Navigate to dashboard
            navigate("/", { replace: true });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                error.message ||
                "Login failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">

                <div className="bg-green-600 text-white text-center p-8">
                    <h1 className="text-3xl font-bold">
                        🛒 SuperMarket
                    </h1>

                    <p className="mt-2 text-green-100">
                        Welcome back! Login to continue.
                    </p>
                </div>

                <div className="p-8">

                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        Login
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Enter your account details.
                    </p>

                    {error && (
                        <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block font-semibold mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                                required
                            />
                        </div>

                        <div>
                            <label className="block font-semibold mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <p className="text-center text-gray-600 mt-6">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="text-green-600 font-bold hover:underline"
                        >
                            Register here
                        </Link>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Login;
