
import { useState } from "react";
import api, { logApiError } from "../api/axios";

function AddProduct() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    unit: "",
    category: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Remove selected image
  const handleRemoveImage = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setImage(null);
    setPreview("");
  };

  // Submit product
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (
      !formData.name.trim() ||
      !formData.category ||
      !formData.unit ||
      formData.price === "" ||
      formData.stock === ""
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!image) {
      setError("Please select a product image.");
      return;
    }

    const price = Number(formData.price);
    const stock = Number(formData.stock);

    if (
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      setError("Enter a valid price and stock quantity.");
      return;
    }

    // Create FormData
    const productData = new FormData();

    productData.append("name", formData.name.trim());
    productData.append("price", price);
    productData.append("stock", stock);
    productData.append("unit", formData.unit);
    productData.append("category", formData.category);
    productData.append(
      "description",
      formData.description.trim()
    );
    productData.append("image", image);

    try {
      setLoading(true);

      const response = await api.post(
        "/api/products",
        productData
      );

      setMessage(
        response.data.message || "Product added successfully!"
      );

      setFormData({
        name: "",
        price: "",
        stock: "",
        unit: "",
        category: "",
        description: "",
      });

      handleRemoveImage();

      const fileInput = document.getElementById("productImage");

      if (fileInput) {
        fileInput.value = "";
      }

    } catch (error) {
      logApiError("Add product request failed:", error);

      setError(
        error.response?.data?.message ||
        "Failed to add product. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow-sm">

        <h1 className="mb-2 text-3xl font-bold text-gray-800">
          Add Product
        </h1>

        <p className="mb-6 text-gray-500">
          Add a new product to your supermarket inventory.
        </p>

        {message && (
          <p className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
            {message}
          </p>
        )}

        {error && (
          <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Product Image */}
          <div>
            <label className="mb-2 block font-medium">
              Product Image *
            </label>

            <input
              id="productImage"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              className="w-full rounded-lg border p-3"
            />

            <p className="mt-1 text-sm text-gray-500">
              JPG, PNG or WEBP. Maximum size: 5 MB.
            </p>

            {preview && (
              <div className="mt-4">
                <img
                  src={preview}
                  alt="Product Preview"
                  className="h-48 w-48 rounded-lg border object-cover"
                />

                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="mt-2 rounded-lg bg-red-100 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-200"
                >
                  Remove Image
                </button>
              </div>
            )}
          </div>

          {/* Product Name */}
          <div>
            <label className="mb-2 block font-medium">
              Product Name *
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              maxLength={100}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Price */}
          <div>
            <label className="mb-2 block font-medium">
              Price *
            </label>

            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              min="0"
              step="0.01"
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Unit */}
          <div>
            <label className="mb-2 block font-medium">
              Unit *
            </label>

            <select
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            >
              <option value="">Select Unit</option>
              <option value="kg">Kilogram (kg)</option>
              <option value="litre">Litre</option>
              <option value="piece">Piece</option>
            </select>
          </div>

          {/* Stock */}
          <div>
            <label className="mb-2 block font-medium">
              Stock *
            </label>

            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Enter stock quantity"
              min="0"
              step="1"
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block font-medium">
              Category *
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            >
              <option value="">Select Category</option>
              <option value="Dairy">Dairy</option>
              <option value="Fruits">Fruits</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Bakery">Bakery</option>
              <option value="Grocery">Grocery</option>
              <option value="Beverages">Beverages</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              maxLength={500}
              rows="4"
              className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Adding Product..." : "Add Product"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddProduct;
