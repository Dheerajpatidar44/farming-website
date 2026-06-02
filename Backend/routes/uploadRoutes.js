import express from "express";
import multer from "multer";
import { toFile } from "@imagekit/nodejs";
import upload from "../middleware/uploadMiddleware.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import { imagekit, hasRequiredImageKitConfig } from "../config/imagekit.js";

const router = express.Router();

router.post("/", protect, (req, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ message: "File too large. Maximum size is 10MB." });
      }
      return res.status(400).json({ message: `Upload error: ${err.message}` });
    } else if (err) {
      return res.status(400).json({ message: err.message });
    }
    next();
  });
}, async (req, res) => {
  if (!hasRequiredImageKitConfig || !imagekit) {
    return res.status(500).json({
      message:
        "ImageKit is not configured. Set IMAGEKIT_PRIVATE_KEY and IMAGEKIT_URL_ENDPOINT in backend .env",
    });
  }

  if (!req.file) {
    return res.status(400).json({ message: "Image file is required" });
  }

  try {
    const originalName = req.file.originalname.replace(/\s+/g, "-");
    const file = await toFile(req.file.buffer, originalName);
    const requestedFolder = req.body?.folder;
    const isValidFolder =
      typeof requestedFolder === "string" && /^\/[a-zA-Z0-9/_-]+$/.test(requestedFolder);
    const folder = isValidFolder ? requestedFolder : process.env.IMAGEKIT_FOLDER || "/products";

    const uploadResponse = await imagekit.files.upload({
      file,
      fileName: `${Date.now()}-${originalName}`,
      folder,
    });

    const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT || "";
    const fileUrl = uploadResponse.url || (urlEndpoint + uploadResponse.filePath) || "";

    res.status(200).json({
      message: "File uploaded successfully",
      url: fileUrl,
      fileId: uploadResponse.fileId,
      name: uploadResponse.name,
    });
  } catch (error) {
    console.error("ImageKit upload error:", error);
    res.status(500).json({
      message: "Failed to upload image",
      error: error.message,
    });
  }
});

export default router;
