import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createSoilTestRequest, getAllRequests, updateSoilStatus, getSingleRequest, deleteSoilRequest } from "../controllers/soilTestingController.js";

const router = express.Router();

router.post("/", protect, createSoilTestRequest);
router.get("/", getAllRequests);
router.get("/:id", getSingleRequest);
router.patch("/:id/status", updateSoilStatus);
router.delete("/:id", deleteSoilRequest);

export default router;
