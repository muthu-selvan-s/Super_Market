
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {

    const navigate = useNavigate();

    const {
        cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount
    } = useCart();

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Shopping Cart
                </h1>

                <p className="text-gray-500 mb-8">
                    You have {cartCount} items in your cart.
                </p>

                {cartItems.length === 0 ? (

                    <div className="bg-white rounded-2xl shadow p-12 text-center">

                        <h2 className="text-2xl font-bold text-gray-700">
                            Your cart is empty
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Add some products to continue shopping.
                        </p>

                        <button
                            onClick={() => navigate("/products")}
                            className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
                        >
                            Continue Shopping
                        </button>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Cart Products */}
                        <div className="lg:col-span-2 space-y-5">

                            {cartItems.map((item) => (

                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl shadow-sm p-5 flex flex-col sm:flex-row gap-5"
                                >

                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full sm:w-36 h-36 object-cover rounded-xl"
                                    />

                                    <div className="flex-1">

                                        <h2 className="text-xl font-bold text-gray-800">
                                            {item.name}
                                        </h2>

                                        <p className="text-gray-500 mt-1">
                                            {item.category}
                                        </p>

                                        <p className="text-green-700 font-bold text-lg mt-2">
                                            ₹{item.price} per item
                                        </p>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-4 mt-4">

                                            <button
                                                onClick={() => decreaseQuantity(item.id)}
                                                className="bg-gray-200 px-4 py-2 rounded-lg"
                                            >
                                                −
                                            </button>

                                            <span className="font-bold">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() => increaseQuantity(item.id)}
                                                className="bg-gray-200 px-4 py-2 rounded-lg"
                                            >
                                                +
                                            </button>

                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-red-600 text-sm mt-4 hover:underline"
                                        >
                                            Remove
                                        </button>

                                    </div>

                                    {/* Product Total */}
                                    <div className="sm:text-right">

                                        <p className="text-gray-500 text-sm">
                                            Subtotal
                                        </p>

                                        <p className="text-xl font-bold text-gray-800">
                                            ₹{item.price * item.quantity}
                                        </p>

                                    </div>

                                </div>

                            ))}

                            <button
                                onClick={clearCart}
                                className="text-red-600 font-semibold hover:underline"
                            >
                                Clear Cart
                            </button>

                        </div>

                        {/* Order Summary */}
                        <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">

                            <h2 className="text-xl font-bold text-gray-800 mb-6">
                                Order Summary
                            </h2>

                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">
                                    Total Items
                                </span>

                                <span className="font-semibold">
                                    {cartCount}
                                </span>
                            </div>

                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">
                                    Subtotal
                                </span>

                                <span className="font-semibold">
                                    ₹{cartTotal}
                                </span>
                            </div>

                            <div className="flex justify-between mb-4">
                                <span className="text-gray-600">
                                    Delivery
                                </span>

                                <span className="text-green-600 font-semibold">
                                    Free
                                </span>
                            </div>

                            <hr className="my-5" />

                            <div className="flex justify-between text-xl font-bold">
                                <span>Grand Total</span>

                                <span className="text-green-700">
                                    ₹{cartTotal}
                                </span>
                            </div>

                            <button
                                onClick={() => alert("Checkout feature coming soon!")}
                                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold mt-7"
                            >
                                Proceed to Checkout
                            </button>

                            <button
                                onClick={() => navigate("/products")}
                                className="w-full border border-green-600 text-green-700 py-3 rounded-lg font-semibold mt-3"
                            >
                                Continue Shopping
                            </button>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Cart;
