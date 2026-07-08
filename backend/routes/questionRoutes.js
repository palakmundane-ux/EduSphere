import express from "express";
import {
  createQuestion,
  getQuestions,
  updateQuestion,
  deleteQuestion,
} from "../controllers/questionController.js";
import { protect } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";

const router = express.Router();

router
  .route("/")
  .get(protect, getQuestions)
  .post(protect, authorize("admin", "faculty"), createQuestion);

router
  .route("/:id")
  .put(protect, authorize("admin", "faculty"), updateQuestion)
  .delete(protect, authorize("admin", "faculty"), deleteQuestion);

export default router;
