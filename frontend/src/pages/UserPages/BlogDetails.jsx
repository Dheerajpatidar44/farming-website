import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BASE_URL } from "../../constants/urls";

const fallbackImage = "/images/sunny.jpg";

const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${BASE_URL}/api/blogs/${slug}`);
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Failed to load blog");
        }

        setBlog(data);
        setError("");
      } catch (err) {
        setError(err.message || "Unable to load blog");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  return (
    <div className="min-h-screen bg-white px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/blogs"
          className="inline-flex items-center rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Back to Blogs
        </Link>

        {loading ? (
          <p className="mt-8 text-gray-600">Loading blog...</p>
        ) : error ? (
          <p className="mt-8 text-red-600">{error}</p>
        ) : !blog ? (
          <p className="mt-8 text-gray-600">Blog not found.</p>
        ) : (
          <article className="mt-6 rounded-2xl bg-[#f8fbf9] p-5 shadow-sm sm:p-8">
            <p className="text-sm text-gray-500">
              {new Date(blog.createdAt).toLocaleString()}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-[#1f8f5f]">{blog.title}</h1>
            <img
              src={blog.image || fallbackImage}
              alt={blog.title}
              className="mt-5 h-72 w-full rounded-xl object-cover sm:h-96"
            />
            <p className="mt-6 whitespace-pre-line text-base leading-7 text-gray-800">
              {blog.description}
            </p>
          </article>
        )}
      </div>
    </div>
  );
};

export default BlogDetails;
