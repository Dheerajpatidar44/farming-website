import User from "../models/User.js";

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name || "",
  email: user.email || "",
  mobile: user.mobile || "",
  role: user.role,
  authProvider: user.authProvider || "local",
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.status(200).json(users.map(sanitizeUser));
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch users" });
  }
};

const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, mobile, role } = req.body;

  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (role && !["admin", "user"].includes(role)) {
      return res.status(400).json({ message: "Invalid role value" });
    }

    if (email) {
      const normalizedEmail = String(email).toLowerCase().trim();
      const exists = await User.findOne({ email: normalizedEmail, _id: { $ne: id } });
      if (exists) {
        return res.status(400).json({ message: "Email already in use by another account" });
      }
      user.email = normalizedEmail;
    }

    if (typeof name === "string") user.name = name.trim();
    if (typeof mobile === "string") user.mobile = mobile.trim();

    if (role) {
      const isSelf = String(req.user?._id) === String(user._id);
      if (isSelf && role !== "admin") {
        return res.status(400).json({ message: "You cannot remove your own admin role" });
      }
      user.role = role;
    }

    await user.save();
    res.status(200).json(sanitizeUser(user));
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update user" });
  }
};

const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isSelf = String(req.user?._id) === String(user._id);
    if (isSelf) {
      return res.status(400).json({ message: "You cannot delete your own admin account" });
    }

    await user.deleteOne();
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to delete user" });
  }
};

export { getUsers, updateUser, deleteUser };
