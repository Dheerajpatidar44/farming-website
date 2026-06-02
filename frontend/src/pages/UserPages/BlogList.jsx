import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BASE_URL } from "../../constants/urls";

const fallbackImage = "/images/sunny.jpg";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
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
        setError(err.message || "Unable to load blogs right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="bg-white text-[#222222] min-h-screen">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-[300px] md:h-[400px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/images/sunny.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Hygenix CropCare Blogs</h1>
          <p className="mt-3 text-lg text-gray-300">Insights, tips and stories from our experts</p>
        </div>
      </motion.section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        {loading ? (
          <p className="text-center text-gray-600">Loading blogs...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : blogs.length === 0 ? (
          <p className="text-center text-gray-600">No blogs have been published yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogs.map((blog) => (
              <motion.div
                key={blog._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-[#f9f9f9] rounded-xl shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={blog.image || fallbackImage}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-5">
                  <p className="text-sm text-gray-500 mb-2">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </p>
                  <h2 className="text-xl font-bold text-[#207d75] mb-2">{blog.title}</h2>
                  <p className="text-gray-700 line-clamp-4 text-md">{blog.description}</p>
                  <Link
                    to={`/blogs/${blog.slug}`}
                    className="mt-4 inline-block text-sm font-semibold text-[#1f8f5f] hover:underline"
                  >
                    Read Full Blog
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default BlogList;
