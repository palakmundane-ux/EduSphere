import express from "express";
import {
  createExam,
  getExams,
  getExamById,
  updateExam,
  deleteExam,
  submitExam,
} from "../controllers/examController.js";
import { protect } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";

const router = express.Router();

router
  .route("/")
  .get(protect, getExams)
  .post(protect, authorize("admin", "faculty"), createExam);

router
  .route("/:id")
  .get(protect, getExamById)
  .put(protect, authorize("admin", "faculty"), updateExam)
  .delete(protect, authorize("admin", "faculty"), deleteExam);

router.post("/:id/submit", protect, authorize("student"), submitExam);

export default router;
