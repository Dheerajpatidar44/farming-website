import Wishlist from "../models/Wishlist.js";

// TOGGLE WISHLIST (ADD/REMOVE)
export const toggleWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user._id;

    if (!productId) {
      return res.status(400).json({ success: false, message: "Product ID is required" });
    }

    let wishlist = await Wishlist.findOne({ user: userId });

    if (!wishlist) {
      wishlist = await Wishlist.create({ user: userId, products: [productId] });
      const populated = await Wishlist.findById(wishlist._id).populate("products");
      return res.status(201).json({ success: true, message: "Added to wishlist", products: populated.products });
    }

    const isAdded = wishlist.products.some(id => id.toString() === productId);

    if (isAdded) {
      wishlist.products.pull(productId);
    } else {
      wishlist.products.push(productId);
    }
    await wishlist.save();
    
    // Return populated wishlist for immediate frontend update
    const updatedWishlist = await Wishlist.findById(wishlist._id).populate("products");
    
    return res.json({ 
      success: true, 
      message: isAdded ? "Removed from wishlist" : "Added to wishlist", 
      products: updatedWishlist.products 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET USER WISHLIST
export const getWishlist = async (req, res) => {
  try {
    const userId = req.user._id;
    const wishlist = await Wishlist.findOne({ user: userId }).populate("products");
    
    if (!wishlist) {
      return res.json({ success: true, products: [] });
    }

    res.json({ success: true, products: wishlist.products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
