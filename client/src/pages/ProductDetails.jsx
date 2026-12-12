
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {

    const location = useLocation();
    const navigate = useNavigate();

    const { addToCart } = useCart();

    const product = location.state?.product;

    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">

                <h1 className="text-2xl font-bold">
                    Product not found
                </h1>

                <button
                    onClick={() => navigate("/products")}
                    className="mt-5 bg-green-600 text-white px-6 py-3 rounded-lg"
                >
                    Back to Products
                </button>

            </div>
        );
    }

    // Add product to cart
    const handleAddToCart = () => {

        addToCart(product, quantity);

        setAdded(true);

    };

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-12">

            <div className="max-w-5xl mx-auto">

                <button
                    onClick={() => navigate("/products")}
                    className="text-green-600 font-semibold mb-8"
                >
                    ← Back to Products
                </button>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-96 object-cover"
                    />

                    <div className="p-8 flex flex-col justify-center">

                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full w-fit text-sm">
                            {product.category}
                        </span>

                        <h1 className="text-3xl font-bold text-gray-800 mt-5">
                            {product.name}
                        </h1>

                        <p className="text-gray-500 mt-4">
                            Fresh quality {product.name} available at our supermarket.
                        </p>

                        <h2 className="text-3xl font-bold text-green-700 mt-6">
                            ₹{product.price}
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Price per item
                        </p>

                        {/* Quantity Selection */}
                        <div className="mt-7">

                            <label className="font-semibold text-gray-700">
                                Select Quantity
                            </label>

                            <div className="flex items-center gap-4 mt-3">

                                <button
                                    onClick={() =>
                                        setQuantity((q) => Math.max(1, q - 1))
                                    }
                                    className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-lg text-xl"
                                >
                                    −
                                </button>

                                <span className="text-xl font-bold">
                                    {quantity}
                                </span>

                                <button
                                    onClick={() =>
                                        setQuantity((q) => q + 1)
                                    }
                                    className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-lg text-xl"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        {/* Total Price */}
                        <div className="mt-6 bg-green-50 p-4 rounded-lg">

                            <p className="text-gray-600">
                                Total Amount
                            </p>

                            <h2 className="text-3xl font-bold text-green-700">
                                ₹{product.price * quantity}
                            </h2>

                        </div>

                        {/* Add to Cart */}
                        <button
                            onClick={handleAddToCart}
                            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold mt-6"
                        >
                            Add to Cart
                        </button>

                        {added && (
                            <div className="mt-4 text-center">

                                <p className="text-green-700 font-semibold">
                                    ✓ Added to cart successfully!
                                </p>

                                <button
                                    onClick={() => navigate("/cart")}
                                    className="text-green-600 underline mt-2"
                                >
                                    Go to Cart
                                </button>

                            </div>
                        )}

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;
