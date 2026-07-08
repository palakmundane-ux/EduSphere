import express from "express";
import { getMyResults, getExamResults, getResultById } from "../controllers/resultController.js";
import { protect } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";

const router = express.Router();

router.get("/my-results", protect, authorize("student"), getMyResults);
router.get("/exam/:examId", protect, authorize("admin", "faculty"), getExamResults);
router.get("/:id", protect, getResultById);

export default router;
