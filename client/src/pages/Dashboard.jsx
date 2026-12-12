
import AISummarizer from "../components/AISummarizer";
import ActivityFeed from "../components/ActivityFeed";

const recentProducts = [
    { name: "Fresh Apples", category: "Fruits", price: 120, stock: 45 },
    { name: "Fresh Milk", category: "Dairy", price: 60, stock: 30 },
    { name: "Fresh Bread", category: "Bakery", price: 45, stock: 18 },
    { name: "Tomatoes", category: "Vegetables", price: 40, stock: 55 }
];

function Dashboard() {
    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">

            <div className="max-w-7xl mx-auto">

                {/* Dashboard Heading */}
                <div className="mb-8">
                    <p className="text-green-600 font-semibold">
                        ADMIN PANEL
                    </p>

                    <h1 className="text-4xl font-bold text-gray-800 mt-2">
                        Dashboard
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Welcome back! Here's your supermarket overview.
                    </p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-green-500">
                        <p className="text-gray-500">Total Products</p>
                        <h2 className="text-3xl font-bold mt-3">120</h2>
                        <p className="text-sm text-green-600 mt-2">
                            Products in store
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-blue-500">
                        <p className="text-gray-500">Total Orders</p>
                        <h2 className="text-3xl font-bold mt-3">85</h2>
                        <p className="text-sm text-blue-600 mt-2">
                            Orders received
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-orange-500">
                        <p className="text-gray-500">Total Customers</p>
                        <h2 className="text-3xl font-bold mt-3">64</h2>
                        <p className="text-sm text-orange-600 mt-2">
                            Registered customers
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-purple-500">
                        <p className="text-gray-500">Total Revenue</p>
                        <h2 className="text-3xl font-bold mt-3">₹24,500</h2>
                        <p className="text-sm text-purple-600 mt-2">
                            Sample revenue
                        </p>
                    </div>

                </div>

                {/* AI Task Auto-Summarizer */}
                <div className="mt-10">
                    <AISummarizer />
                </div>

                {/* Live Workspace Activity Feed */}
                <div className="mt-10">
                    <ActivityFeed />
                </div>

                {/* Recent Products Table */}
                <div className="bg-white rounded-2xl shadow-sm mt-10 overflow-hidden">

                    <div className="p-6 border-b">
                        <h2 className="text-xl font-bold text-gray-800">
                            Recent Products
                        </h2>

                        <p className="text-gray-500 text-sm mt-1">
                            Overview of products in your store.
                        </p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">

                            <thead className="bg-gray-100 text-gray-600">
                                <tr>
                                    <th className="p-4">Product Name</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Price</th>
                                    <th className="p-4">Stock</th>
                                    <th className="p-4">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentProducts.map((product) => (
                                    <tr
                                        key={product.name}
                                        className="border-t hover:bg-gray-50"
                                    >
                                        <td className="p-4 font-semibold">
                                            {product.name}
                                        </td>

                                        <td className="p-4 text-gray-600">
                                            {product.category}
                                        </td>

                                        <td className="p-4">
                                            ₹{product.price}
                                        </td>

                                        <td className="p-4">
                                            {product.stock}
                                        </td>

                                        <td className="p-4">
                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                                Available
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>

                        </table>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Dashboard;
