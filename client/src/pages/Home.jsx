
import { Link } from "react-router-dom";

const products = [
    {
        name: "Fresh Apples",
        category: "Fruits",
        price: 120,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
    },
    {
        name: "Fresh Milk",
        category: "Dairy",
        price: 60,
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500"
    },
    {
        name: "Tomatoes",
        category: "Vegetables",
        price: 40,
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
        name: "Fresh Bread",
        category: "Bakery",
        price: 45,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500"
    }
];

function Home() {
    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="bg-green-700 text-white">
                <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

                    <div>
                        <p className="text-green-200 font-semibold mb-3">
                            FRESHNESS DELIVERED DAILY
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                            Fresh groceries,
                            <span className="text-yellow-300"> happy living.</span>
                        </h1>

                        <p className="mt-5 text-green-100 text-lg">
                            Shop fresh fruits, vegetables and daily essentials
                            at great prices.
                        </p>

                        <Link
                            to="/products"
                            className="inline-block mt-8 bg-yellow-400 text-green-900 font-bold px-7 py-3 rounded-lg hover:bg-yellow-300"
                        >
                            Shop Now →
                        </Link>
                    </div>

                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900"
                            alt="Fresh vegetables and groceries"
                            className="w-full h-80 object-cover rounded-3xl shadow-2xl"
                        />
                    </div>

                </div>
            </section>

            {/* Categories */}
            <section className="max-w-7xl mx-auto px-6 py-14">

                <h2 className="text-3xl font-bold text-gray-800">
                    Shop by Category
                </h2>

                <p className="text-gray-500 mt-2">
                    Find everything you need for your home.
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

                    {[
                        {
                            name: "Fruits",
                            image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=500"
                        },
                        {
                            name: "Vegetables",
                            image: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=500"
                        },
                        {
                            name: "Dairy",
                            image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500"
                        },
                        {
                            name: "Bakery",
                            image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500"
                        }
                    ].map((category) => (
                        <Link
                            to="/products"
                            key={category.name}
                            className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
                        >
                            <img
                                src={category.image}
                                alt={category.name}
                                className="w-full h-36 object-cover"
                            />

                            <h3 className="text-center font-bold text-lg py-4">
                                {category.name}
                            </h3>
                        </Link>
                    ))}

                </div>
            </section>

            {/* Featured Products */}
            <section className="max-w-7xl mx-auto px-6 pb-16">

                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800">
                            Popular Products
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Our customers' everyday favourites.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="text-green-700 font-semibold hover:underline"
                    >
                        View All →
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

                    {products.map((product) => (
                        <div
                            key={product.name}
                            className="bg-white rounded-2xl shadow overflow-hidden hover:shadow-xl transition"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-48 object-cover"
                            />

                            <div className="p-5">
                                <p className="text-sm text-green-600">
                                    {product.category}
                                </p>

                                <h3 className="font-bold text-lg mt-1">
                                    {product.name}
                                </h3>

                                <p className="text-xl font-bold mt-3">
                                    ₹{product.price}
                                </p>

                                <Link
                                    to="/products"
                                    className="block text-center bg-green-600 text-white py-2 rounded-lg mt-4 hover:bg-green-700"
                                >
                                    Explore Products
                                </Link>
                            </div>
                        </div>
                    ))}

                </div>
            </section>

        </div>
    );
}

export default Home;
