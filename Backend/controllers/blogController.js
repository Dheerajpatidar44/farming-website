import mongoose from "mongoose";
import Blog from "../models/Blog.js";

const slugify = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

const createUniqueSlug = async (title, excludeId = null) => {
  const base = slugify(title) || "blog";
  let candidate = base;
  let counter = 1;

  while (true) {
    const existing = await Blog.findOne({
      slug: candidate,
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    }).select("_id");

    if (!existing) return candidate;

    counter += 1;
    candidate = `${base}-${counter}`;
  }
};

const ensureBlogSlug = async (blog) => {
  if (blog.slug) return blog;
  blog.slug = await createUniqueSlug(blog.title, blog._id);
  await blog.save();
  return blog;
};

const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }).populate("createdBy", "name email");
    const withSlugs = await Promise.all(blogs.map((blog) => ensureBlogSlug(blog)));
    res.json(withSlugs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id) ? { $or: [{ _id: id }, { slug: id }] } : { slug: id };

    let blog = await Blog.findOne(query).populate("createdBy", "name email");
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    blog = await ensureBlogSlug(blog);
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBlog = async (req, res) => {
  const { title, description, image } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  try {
    const slug = await createUniqueSlug(title);

    const blog = await Blog.create({
      title,
      slug,
      description,
      image: image || "",
      createdBy: req.user._id,
    });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBlog = async (req, res) => {
  const { title, description, image } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    blog.title = title;
    blog.slug = await createUniqueSlug(title, blog._id);
    blog.description = description;
    blog.image = image || "";

    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    await blog.deleteOne();
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getBlogs, getBlogById, createBlog, updateBlog, deleteBlog };
