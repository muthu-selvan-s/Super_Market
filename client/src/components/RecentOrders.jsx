const orders = [
  {
    id: "#ORD001",
    customer: "Rahul Kumar",
    product: "Fresh Vegetables",
    amount: 450,
    status: "Completed",
  },
  {
    id: "#ORD002",
    customer: "Priya Sharma",
    product: "Milk & Dairy",
    amount: 280,
    status: "Pending",
  },
  {
    id: "#ORD003",
    customer: "Arun Kumar",
    product: "Groceries",
    amount: 1200,
    status: "Processing",
  },
  {
    id: "#ORD004",
    customer: "Divya",
    product: "Fruits",
    amount: 650,
    status: "Completed",
  },
  {
    id: "#ORD005",
    customer: "Karthik",
    product: "Bakery Items",
    amount: 320,
    status: "Pending",
  },
];

function RecentOrders() {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      {/* Header */}
      <div className="border-b p-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Orders
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Latest customer orders
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="px-5 py-3 font-medium">Order ID</th>
              <th className="px-5 py-3 font-medium">Customer</th>
              <th className="px-5 py-3 font-medium">Product</th>
              <th className="px-5 py-3 font-medium">Amount</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="transition hover:bg-gray-50"
              >
                <td className="px-5 py-4 font-medium text-gray-900">
                  {order.id}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {order.customer}
                </td>

                <td className="px-5 py-4 text-gray-600">
                  {order.product}
                </td>

                <td className="px-5 py-4 font-medium">
                  ₹{order.amount}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      order.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentOrders;