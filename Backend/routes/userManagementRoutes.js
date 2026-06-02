import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { getUsers, updateUser, deleteUser } from "../controllers/userManagementController.js";

const router = express.Router();

router.get("/", protect, adminOnly, getUsers);
router.put("/:id", protect, adminOnly, updateUser);
router.delete("/:id", protect, adminOnly, deleteUser);

export default router;
