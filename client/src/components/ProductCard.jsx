function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <div className="text-4xl text-center">
        {product.emoji}
      </div>

      <h2 className="font-bold mt-3">{product.name}</h2>

      <p className="text-green-700">
        ₹{product.price}
      </p>

      <p className="text-gray-500">
        Stock: {product.stock}
      </p>

      {product.stock < 10 && (
        <p className="text-red-500 font-semibold">
          Low Stock
        </p>
      )}
    </div>
  );
}

export default ProductCard;