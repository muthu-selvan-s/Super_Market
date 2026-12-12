
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const productList = [
    // FRUITS
    {
        id: 1,
        name: "Fresh Apples",
        category: "Fruits",
        price: 120,
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
    },
    {
        id: 2,
        name: "Bananas",
        category: "Fruits",
        price: 50,
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500"
    },
    {
        id: 9,
        name: "Fresh Oranges",
        category: "Fruits",
        price: 80,
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=500"
    },
    {
        id: 10,
        name: "Green Grapes",
        category: "Fruits",
        price: 90,
        image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=500"
    },
    {
        id: 11,
        name: "Fresh Strawberries",
        category: "Fruits",
        price: 150,
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=500"
    },
    {
        id: 19,
        name: "Fresh Blueberries",
        category: "Fruits",
        price: 180,
        image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=500"
    },

    // VEGETABLES
    {
        id: 3,
        name: "Fresh Tomatoes",
        category: "Vegetables",
        price: 40,
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500"
    },
    {
        id: 4,
        name: "Fresh Carrots",
        category: "Vegetables",
        price: 35,
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
    },
    {
        id: 12,
        name: "Fresh Potatoes",
        category: "Vegetables",
        price: 30,
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500"
    },
    {
        id: 13,
        name: "Fresh Onions",
        category: "Vegetables",
        price: 40,
        image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500"
    },
    {
        id: 14,
        name: "Fresh Spinach",
        category: "Vegetables",
        price: 25,
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500"
    },
    {
        id: 20,
        name: "Fresh Cucumber",
        category: "Vegetables",
        price: 35,
        image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500"
    },

    // DAIRY
    {
        id: 5,
        name: "Fresh Milk",
        category: "Dairy",
        price: 60,
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500"
    },
    {
        id: 6,
        name: "Cheese",
        category: "Dairy",
        price: 100,
        image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=500"
    },
    {
        id: 15,
        name: "Fresh Yogurt",
        category: "Dairy",
        price: 45,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
    },
    {
        id: 16,
        name: "Fresh Butter",
        category: "Dairy",
        price: 55,
        image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=500"
    },

    // BAKERY
    {
        id: 7,
        name: "Fresh Bread",
        category: "Bakery",
        price: 45,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500"
    },
    {
        id: 8,
        name: "Croissants",
        category: "Bakery",
        price: 80,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500"
    },
    {
        id: 17,
        name: "Chocolate Cookies",
        category: "Bakery",
        price: 70,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500"
    },
    {
        id: 18,
        name: "Chocolate Cake",
        category: "Bakery",
        price: 250,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },

    // BISCUITS
    {
        id: 21,
        name: "Marie Gold Biscuits",
        category: "Biscuits",
        price: 30,
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500"
    },
    {
        id: 22,
        name: "Good Day Biscuits",
        category: "Biscuits",
        price: 40,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500"
    },
    {
        id: 23,
        name: "Bourbon Biscuits",
        category: "Biscuits",
        price: 35,
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500"
    },
    {
        id: 24,
        name: "Oreo Biscuits",
        category: "Biscuits",
        price: 50,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500"
    },

    // COOL DRINKS
    {
        id: 25,
        name: "Coca Cola",
        category: "Cool Drinks",
        price: 40,
        image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500"
    },
    {
    id: 26,
    name: "Thums Up",
    category: "Cool Drinks",
    price: 40,
     image: "https://cdn1.jiomartjcp.com/v2/catalog-cloud/jiomar/original/images/othe/egurhk/.j/pg/0000000004912973101.jpg.4a1acea2b3.jpg"
    },
    {
        id: 27,
        name: "Fanta",
        category: "Cool Drinks",
        price: 40,
        image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500"
    },
    {
        id: 28,
        name: "Pepsi",
        category: "Cool Drinks",
        price: 40,
        image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=500"
    },

    // DALS
    {
        id: 29,
        name: "Toor Dal",
        category: "Dals",
        price: 140,
        image: "https://www.bbassets.com/media/uploads/p/l/10000425_19-bb-royal-toor-dalarhar-dal-desi.jpg"
    },
    {
        id: 30,
        name: "Moong Dal",
        category: "Dals",
        price: 120,
        image: "https://www.bbassets.com/media/uploads/p/l/30002287_12-tata-sampann-unpolished-moong-dal.jpg"
    },
    {
        id: 31,
        name: "Urad Dal",
        category: "Dals",
        price: 110,
        image: "https://www.bbassets.com/media/uploads/p/l/30010377_11-bb-popular-urad-dal-split.jpg"
    },
    {
        id: 32,
        name: "Chana Dal",
        category: "Dals",
        price: 90,
       image: "https://www.bbassets.com/media/uploads/p/l/20000432_16-bb-popular-channa-dal.jpg"
    },

    // OILS
    {
        id: 33,
        name: "Sunflower Oil",
        category: "Oils",
        price: 150,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500"
    },
    {
        id: 34,
        name: "Groundnut Oil",
        category: "Oils",
        price: 180,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500"
    },
    {
        id: 35,
        name: "Coconut Oil",
        category: "Oils",
        price: 160,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500"
    },
    {
        id: 36,
        name: "Gingelly Oil",
        category: "Oils",
        price: 220,
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500"
    }
];

function Products() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredProducts = productList.filter((product) => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">

            <div className="max-w-7xl mx-auto">

                <div className="mb-8">
                    <p className="text-green-600 font-semibold">
                        OUR STORE
                    </p>

                    <h1 className="text-4xl font-bold text-gray-800 mt-2">
                        All Products
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Fresh quality products at affordable prices.
                    </p>
                </div>

                {/* Search and Category Filter */}
                <div className="bg-white p-5 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 mb-8">

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    />

                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    >
                        <option value="All">All Categories</option>
                        <option value="Fruits">Fruits</option>
                        <option value="Vegetables">Vegetables</option>
                        <option value="Dairy">Dairy</option>
                        <option value="Bakery">Bakery</option>
                        <option value="Biscuits">Biscuits</option>
                        <option value="Cool Drinks">Cool Drinks</option>
                        <option value="Dals">Dals</option>
                        <option value="Oils">Oils</option>
                    </select>

                </div>

                <p className="text-gray-500 mb-5">
                    Showing {filteredProducts.length} products
                </p>

                {/* Product Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-xl transition"
                        >

                            <div className="relative">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-52 object-cover"
                                />

                                <span className="absolute top-3 left-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full">
                                    {product.category}
                                </span>
                            </div>

                            <div className="p-5">

                                <h2 className="text-lg font-bold text-gray-800">
                                    {product.name}
                                </h2>

                                <div className="flex justify-between items-center mt-4">
                                    <p className="text-2xl font-bold text-green-700">
                                        ₹{product.price}
                                    </p>

                                    <span className="text-sm text-gray-500">
                                        Per item
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate(`/products/${product.id}`, {
                                            state: { product }
                                        })
                                    }
                                    className="w-full mt-5 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
                                >
                                    View Product
                                </button>

                            </div>
                        </div>
                    ))}

                </div>

                {filteredProducts.length === 0 && (
                    <div className="bg-white text-center p-12 rounded-2xl">
                        <h2 className="text-xl font-bold text-gray-700">
                            No products found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Try another product name or category.
                        </p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Products;
