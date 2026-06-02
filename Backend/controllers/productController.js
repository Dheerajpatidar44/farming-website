import Product from "../models/Product.js";

const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 }).populate("createdBy", "name email");
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("createdBy", "name email");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  const { name, description, images, price, quantity, unit, category } = req.body;

  if (!name || !description || price === undefined || price === null || quantity === undefined || quantity === null) {
    return res.status(400).json({ message: "Name, description, price, quantity and unit are required" });
  }

  try {
    const product = await Product.create({
      name,
      description,
      images: Array.isArray(images) ? images : images ? [images] : [],
      price: Number(price),
      quantity: Number(quantity),
      unit: unit || "pcs",
      category: category || "Fruit Seeds",
      createdBy: req.user._id,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  const { name, description, images, price, quantity, unit, category } = req.body;

  if (!name || !description || price === undefined || price === null || quantity === undefined || quantity === null) {
    return res.status(400).json({ message: "Name, description, price, quantity and unit are required" });
  }

  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    product.name = name;
    product.description = description;
    product.images = Array.isArray(images) ? images : images ? [images] : product.images || [];
    product.price = Number(price);
    product.quantity = Number(quantity);
    product.unit = unit || "pcs";
    product.category = category || product.category || "Fruit Seeds";

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await product.deleteOne();
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
