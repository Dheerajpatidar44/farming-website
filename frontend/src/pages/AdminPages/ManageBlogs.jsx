import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { BASE_URL } from "../../constants/urls";

const initialForm = {
  title: "",
  description: "",
  image: "",
};

const ManageBlogs = () => {
  const user = useSelector((state) => state.auth.admin);
  const token = user?.token || "";

  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [error, setError] = useState("");

  const authHeaders = useMemo(
    () => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    }),
    [token]
  );

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/api/blogs`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch blogs");
      }

      setBlogs(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return undefined;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreview(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setImageFile(null);
    setEditingId(null);
  };

  const handleEdit = (blog) => {
    setForm({
      title: blog.title || "",
      description: blog.description || "",
      image: blog.image || "",
    });
    setImageFile(null);
    setEditingId(blog._id);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
  };

  const uploadImage = async () => {
    if (!token) {
      throw new Error("Login again. Admin token missing.");
    }

    if (!imageFile) return form.image;

    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("folder", "/blogs");

    setUploadingImage(true);

    try {
      const res = await fetch(`${BASE_URL}/api/upload`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Image upload failed");

      const uploadedUrl = data.url || "";
      setForm((prev) => ({ ...prev, image: uploadedUrl }));
      return uploadedUrl;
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

    try {
      setSubmitting(true);
      setError("");
      const uploadedImageUrl = await uploadImage();

      const url = editingId
        ? `${BASE_URL}/api/blogs/${editingId}`
        : `${BASE_URL}/api/blogs`;
      const method = editingId ? "PUT" : "POST";
      const payload = {
        ...form,
        image: uploadedImageUrl || form.image,
      };

      const res = await fetch(url, {
        method,
        headers: authHeaders,
        body: JSON.stringify(payload),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to save blog");

      await fetchBlogs();
      resetForm();
    } catch (err) {
      setError(err.message || "Failed to save blog");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!token) {
      setError("Login again. Admin token missing.");
      return;
    }

    const confirmDelete = window.confirm("Delete this blog permanently?");
    if (!confirmDelete) return;

    try {
      setError("");
      const res = await fetch(`${BASE_URL}/api/blogs/${id}`, {
        method: "DELETE",
        headers: authHeaders,
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete blog");

      setBlogs((prev) => prev.filter((blog) => blog._id !== id));
      if (editingId === id) resetForm();
    } catch (err) {
      setError(err.message || "Failed to delete blog");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f8f5] p-4 sm:p-6">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[360px_1fr]">
        <section className="rounded-xl bg-white p-5 shadow-md">
          <h1 className="text-2xl font-bold text-[#1f8f5f]">
            {editingId ? "Update Blog" : "Create Blog"}
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Add or edit blog posts for the user blog section.
          </p>

          {error && (
            <p className="mt-3 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Title
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#1f8f5f]"
                placeholder="Enter blog title"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Blog Image
              </label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp"
                onChange={handleImageSelect}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none file:mr-3 file:rounded-md file:border-0 file:bg-[#1f8f5f] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-white hover:file:bg-[#18754d] focus:ring-2 focus:ring-[#1f8f5f]"
              />
              <p className="mt-1 text-xs text-gray-500">
                JPG, PNG or WEBP (max 5 MB)
              </p>
              {(imagePreview || form.image) && (
                <img
                  src={imagePreview || form.image}
                  alt="Blog preview"
                  className="mt-3 h-36 w-full rounded-md object-cover"
                />
              )}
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
                rows={6}
                className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-[#1f8f5f]"
                placeholder="Write blog description..."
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
                  ? "Update Blog"
                  : "Create Blog"}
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
          <h2 className="text-2xl font-bold text-gray-900">All Blogs</h2>
          <p className="mt-1 text-sm text-gray-600">
            These blogs are visible on the user blog page.
          </p>

          {loading ? (
            <p className="mt-5 text-gray-600">Loading blogs...</p>
          ) : blogs.length === 0 ? (
            <p className="mt-5 text-gray-600">No blogs available. Create one.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {blogs.map((blog) => (
                <article
                  key={blog._id}
                  className="rounded-lg border border-gray-200 p-4 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-[#1f8f5f]">
                        {blog.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600">
                        {new Date(blog.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(blog)}
                        className="rounded-md bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(blog._id)}
                        className="rounded-md bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {blog.image && (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="mt-4 h-44 w-full rounded-md object-cover"
                    />
                  )}

                  <p className="mt-3 whitespace-pre-line text-gray-700">
                    {blog.description}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ManageBlogs;
