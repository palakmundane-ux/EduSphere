import express from "express";
import { getAllUsers, createUser, updateUser, deleteUser } from "../controllers/adminController.js";
import { protect } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";

const router = express.Router();

router.use(protect, authorize("admin"));

router.route("/users").get(getAllUsers).post(createUser);
router.route("/users/:id").put(updateUser).delete(deleteUser);

export default router;
