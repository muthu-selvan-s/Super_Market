function Orders() {
  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold">Orders</h1>

      <div className="bg-white p-5 rounded-lg shadow mt-5">
        <p>Order #101</p>
        <p>Customer: Ravi</p>
        <p>Total: ₹500</p>
        <p className="text-green-600">Status: Completed</p>
      </div>
    </div>
  );
}

export default Orders;