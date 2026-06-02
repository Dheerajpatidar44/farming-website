import express from "express";
import {
	registerUser,
	loginUser,
	loginAdmin,
	googleAuth,
	startGoogleAuth,
	googleCallback,
	getUserProfile,
	updateUserProfile,
	logoutUser,
	forgotPassword,
	verifyOTP,
	resetPassword,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/admin/login", loginAdmin);
router.post("/google", googleAuth);
router.get("/google/start", startGoogleAuth);
router.get("/google/callback", googleCallback);
router.get("/profile", protect, getUserProfile);
router.put("/profile", protect, updateUserProfile);
router.post("/logout", protect, logoutUser);

router.post("/forgot-password", forgotPassword);
router.post("/verify-otp", verifyOTP);
router.post("/reset-password", resetPassword);

export default router;
