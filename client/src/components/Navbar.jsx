
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import socket from "../socket/socket";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const { user, logout, loading } = useAuth();
    const { cartCount } = useCart();

    const navigate = useNavigate();

    const isAdmin = user?.role === "admin";

    const adminLinks = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Add Product", path: "/add-product" },
        { name: "Orders", path: "/orders" },
        { name: "Customers", path: "/customers" }
    ];

    const commonLinks = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "AI Assistant", path: "/ai" },
        { name: "Cart", path: "/cart" }
    ];

    const links = user
        ? [...commonLinks, ...(isAdmin ? adminLinks : [])]
        : [];

    const linkStyle = ({ isActive }) =>
        `font-medium transition ${
            isActive
                ? "text-green-700"
                : "text-gray-700 hover:text-green-600"
        }`;

    // Logout Function
    const handleLogout = async () => {
        try {
            // Disconnect Socket.IO
            socket.disconnect();

            // Logout from application
            await logout();

            setMenuOpen(false);

            navigate("/login", { replace: true });

        } catch (error) {
            alert(
                error.response?.data?.message ||
                error.message
            );
        }
    };

    // Navigation link with live cart count
    const renderLink = (link) => (
        <NavLink
            key={link.path}
            to={link.path}
            onClick={() => setMenuOpen(false)}
            className={linkStyle}
        >
            {link.name === "Cart" ? (
                <span className="flex items-center gap-2">
                    🛒 Cart

                    {cartCount > 0 && (
                        <span className="bg-red-500 text-white text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                            {cartCount}
                        </span>
                    )}
                </span>
            ) : (
                link.name
            )}
        </NavLink>
    );

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">

            <div className="max-w-7xl mx-auto px-5">

                <div className="h-20 flex justify-between items-center">

                    {/* Logo */}
                    <NavLink
                        to="/"
                        className="text-2xl font-bold text-green-600"
                    >
                        🛒 SuperMarket
                    </NavLink>

                    {!loading && (
                        <>
                            {/* Desktop Navigation */}
                            {user ? (
                                <>
                                    <div className="hidden lg:flex items-center gap-6">
                                        {links.map(renderLink)}
                                    </div>

                                    <div className="hidden lg:flex items-center gap-4">

                                        <span className="text-gray-600">
                                            Hi, {user.name}
                                        </span>

                                        <button
                                            onClick={handleLogout}
                                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                                        >
                                            Logout
                                        </button>

                                    </div>
                                </>
                            ) : (
                                <div className="hidden lg:flex items-center gap-5">

                                    <NavLink
                                        to="/login"
                                        className={linkStyle}
                                    >
                                        Login
                                    </NavLink>

                                    <NavLink
                                        to="/register"
                                        className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700"
                                    >
                                        Register
                                    </NavLink>

                                </div>
                            )}
                        </>
                    )}

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden text-3xl"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>

                </div>

                {/* Mobile Navigation */}
                {menuOpen && !loading && (

                    <div className="lg:hidden border-t py-5 flex flex-col gap-5">

                        {user ? (
                            <>
                                <p className="text-green-700 font-semibold">
                                    Welcome, {user.name}
                                </p>

                                {links.map(renderLink)}

                                <button
                                    onClick={handleLogout}
                                    className="bg-red-500 text-white py-3 rounded-lg"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink
                                    to="/login"
                                    onClick={() => setMenuOpen(false)}
                                    className={linkStyle}
                                >
                                    Login
                                </NavLink>

                                <NavLink
                                    to="/register"
                                    onClick={() => setMenuOpen(false)}
                                    className="bg-green-600 text-white text-center py-3 rounded-lg"
                                >
                                    Register
                                </NavLink>
                            </>
                        )}

                    </div>
                )}

            </div>

        </nav>
    );
}

export default Navbar;
