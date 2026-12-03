
import express from "express";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  uploadTaskAttachment,
} from "../controllers/TaskController.js";

import upload from "../middleware/upload.js";

const router = express.Router();

// CREATE TASK
router.post("/", createTask);

// GET ALL TASKS
router.get("/", getTasks);

// GET SINGLE TASK
router.get("/:id", getTaskById);

// UPDATE TASK
router.put("/:id", updateTask);

// DELETE TASK
router.delete("/:id", deleteTask);

// UPLOAD TASK ATTACHMENT
router.post(
  "/:id/attachment",
  upload.single("attachment"),
  uploadTaskAttachment
);

export default router;
