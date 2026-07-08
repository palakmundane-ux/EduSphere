import express from "express";
import { getAdminAnalytics, getStudentAnalytics } from "../controllers/analyticsController.js";
import { protect } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";

const router = express.Router();

router.get("/admin", protect, authorize("admin", "faculty"), getAdminAnalytics);
router.get("/student", protect, authorize("student"), getStudentAnalytics);

export default router;
