import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../constants/urls";

const initialForm = {
  name: "",
  description: "",
  images: [],
  price: "",
  quantity: "",
  unit: "pcs",
  category: "Fruit Seeds",
};

const ManageProducts = () => {
  const user = useSelector((state) => state.auth.admin);
  const token = user?.token || "";

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [error, setError] = useState("");

  const authHeaders = useMemo(
    () => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/products`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to fetch products");

      setProducts(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (imageFiles.length === 0) {
      setImagePreviews([]);
      return undefined;
    }

    const objectUrls = imageFiles.map((file) => URL.createObjectURL(file));
    setImagePreviews(objectUrls);

    return () => objectUrls.forEach((url) => URL.revokeObjectURL(url));
  }, [imageFiles]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setImageFiles([]);
    setEditingId(null);
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name || "",
      description: product.description || "",
      images: Array.isArray(product.images) ? product.images : [product.image].filter(Boolean),
      price: product.price?.toString() || "",
      quantity: product.quantity?.toString() || "",
      unit: product.unit || "pcs",
      category: product.category || "Fruit Seeds",
    });
    setImageFiles([]);
    setEditingId(product._id);
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files || []);
    setImageFiles((prev) => [...prev, ...files]);
  };

  const removeNewImage = (index) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const uploadImages = async () => {
    if (!token) throw new Error("Login again. Admin token missing.");
    if (imageFiles.length === 0) return form.images;

    setUploadingImage(true);
    const uploadedUrls = [];

    try {
      for (const file of imageFiles) {
        const formData = new FormData();
        formData.append("image", file);

        const res = await fetch(`${BASE_URL}/api/upload`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
          body: formData,
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Image upload failed");
        if (data.url) uploadedUrls.push(data.url);
      }

      const allImages = [...form.images, ...uploadedUrls];
      setForm((prev) => ({ ...prev, images: allImages }));
      return allImages;
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setError("Login again. Admin token missing.");
      return;
    }

    const priceNumber = Number(form.price);
    const quantityNumber = Number(form.quantity);

    try {
      setSubmitting(true);
      setError("");
      const allImageUrls = await uploadImages();

      const url = editingId
        ? `${BASE_URL}/api/products/${editingId}`
        : `${BASE_URL}/api/products`;
      const method = editingId ? "PUT" : "POST";

      const payload = {
        ...form,
        images: allImageUrls,
        price: priceNumber,
        quantity: quantityNumber,
      };

      const res = await fetch(url, {
        method,
        headers: authHeaders,
        body: JSON.stringify(payload),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to save product");

      await fetchProducts();
      resetForm();
    } catch (err) {
      setError(err.message || "Failed to save product");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!token) {
      setError("Login again. Admin token missing.");
      return;
    }

    const confirmDelete = window.confirm("Delete this product permanently?");
    if (!confirmDelete) return;

    try {
      setError("");
      const res = await fetch(`${BASE_URL}/api/products/${id}`, {
        method: "DELETE",
        headers: authHeaders,
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete product");

      setProducts((prev) => prev.filter((product) => product._id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      setError(err.message || "Failed to delete product");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f8f5] p-4 sm:p-6">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[360px_1fr]">
        <section className="rounded-xl bg-white p-5 shadow-md">
          <h1 className="text-2xl font-bold text-[#1f8f5f]">
            {editingId ? "Update Product" : "Add Product"}
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Create and manage products visible on the user product page.
          </p>

          {error && (
            <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Product Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#1f8f5f]"
                placeholder="Enter product name"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Price
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#1f8f5f]"
                  placeholder="Enter product price"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Quantity
                </label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#1f8f5f]"
                  placeholder="Enter quantity"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Unit
              </label>
              <select
                name="unit"
                value={form.unit}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#1f8f5f]"
              >
                <option value="ml">ml</option>
                <option value="l">liter</option>
                <option value="g">gram</option>
                <option value="kg">kg</option>
                <option value="pcs">pcs</option>
                <option value="pack">pack</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#1f8f5f]"
              >
                              <option value="Fruit Seeds">Fruit Seeds</option>
                <option value="Vegetable Seeds">Vegetable Seeds</option>
                <option value="Fertilizers">Fertilizers</option>
                <option value="Pesticides">Pesticides</option>
                <option value="Herbs">Herbs</option>
                <option value="Organic">Organic</option>
                <option value="Tools & Equipment">Tools & Equipment</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Product Images (Multiple)
              </label>
              <input
                type="file"
                multiple
                accept="image/*.jfif,image/*.avif,image/png,image/jpeg,image/webp"
                onChange={handleImageSelect}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none file:mr-3 file:rounded-md file:border-0 file:bg-[#1f8f5f] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-white hover:file:bg-[#18754d] focus:ring-2 focus:ring-[#1f8f5f]"
              />
              <p className="mt-1 text-xs text-gray-500">
                Select 4-5 images. Max 10MB each.
              </p>

              {/* Previews & Existing Images */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {form.images.map((img, idx) => (
                  <div key={`existing-${idx}`} className="relative group h-20 w-full overflow-hidden rounded-md border bg-gray-50">
                    <img src={img} alt="" className="h-full w-full object-contain" />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(idx)}
                      className="absolute top-1 right-1 rounded-full bg-red-600 p-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                {imagePreviews.map((preview, idx) => (
                  <div key={`new-${idx}`} className="relative group h-20 w-full overflow-hidden rounded-md border bg-gray-100 border-dashed border-green-400">
                    <img src={preview} alt="" className="h-full w-full object-contain" />
                    <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                       <span className="text-[10px] bg-green-600 text-white px-1 rounded animate-pulse">New</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeNewImage(idx)}
                      className="absolute top-1 right-1 rounded-full bg-red-600 p-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows={5}
                className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#1f8f5f]"
                placeholder="Write product description..."
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={submitting || uploadingImage}
                className="rounded-md bg-[#1f8f5f] px-4 py-2 text-sm font-medium text-white hover:bg-[#18754d] disabled:cursor-not-allowed disabled:bg-green-300"
              >
                {submitting || uploadingImage
                  ? uploadingImage
                    ? "Uploading image..."
                    : "Saving..."
                  : editingId
                  ? "Update Product"
                  : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-xl bg-white p-5 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900">All Products</h2>

          {loading ? (
            <p className="mt-5 text-gray-600">Loading products...</p>
          ) : products.length === 0 ? (
            <p className="mt-5 text-gray-600">No products available. Add one.</p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {products.map((product) => (
                <article
                  key={product._id}
                  className="rounded-lg border border-gray-200 p-4 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-[#1f8f5f]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#0d738d]">
                    Rs. {Number(product.price).toFixed(2)}
                  </p>
                  <p className="mt-1 text-xs font-medium text-gray-600">
                    Pack Size: {Number(product.quantity || 0)} {product.unit || "pcs"}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#2b5d39]">
                    Category: {product.category || "Seeds"}
                  </p>
                  {((Array.isArray(product.images) && product.images.length > 0) || product.image) && (
                    <img
                      src={(Array.isArray(product.images) && product.images.length > 0 ? product.images[0] : product.image)}
                      alt={product.name}
                      className="mt-3 h-48 w-full rounded-md object-contain bg-gray-50 border border-gray-100"
                    />
                  )}
                  <p className="mt-3 text-sm text-gray-700">{product.description}</p>
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ManageProducts;
