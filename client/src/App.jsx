
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import ChatBox from "./components/ChatBox";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AISummarizerPage from "./pages/AISummarizerPage";
import Cart from "./pages/Cart";

// Common layout for Admin and User
function ProtectedLayout() {
    return (
        <>
            <Outlet />

            {/* Workspace Chat available to Admin and User */}
            <div className="max-w-7xl mx-auto px-6 pb-10">
                <ChatBox />
            </div>
        </>
    );
}

function App() {
    return (
        <AuthProvider>
            <CartProvider>

                <Navbar />

                <Routes>

                    {/* Public routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Protected routes */}
                    <Route element={<ProtectedRoute />}>

                        <Route element={<ProtectedLayout />}>

                            <Route path="/" element={<Home />} />

                            <Route path="/products" element={<Products />} />

                            <Route
                                path="/products/:id"
                                element={<ProductDetails />}
                            />

                            <Route path="/cart" element={<Cart />} />

                            <Route path="/ai" element={<AISummarizerPage />} />

                            <Route path="/dashboard" element={<Dashboard />} />

                            <Route path="/add-product" element={<AddProduct />} />

                            <Route path="/orders" element={<Orders />} />

                            <Route path="/customers" element={<Customers />} />

                        </Route>

                    </Route>

                    {/* Invalid route */}
                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>

            </CartProvider>
        </AuthProvider>
    );
}

export default App;
