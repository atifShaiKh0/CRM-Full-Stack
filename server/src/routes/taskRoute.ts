import { Router } from "express";

import { createTask, getTasks, updateTaskStatus } from "../controllers/taskController";


const router = Router();

router.get("/:projectId", getTasks);
router.post("/", createTask);
router.patch("/:taskId", updateTaskStatus);

export default router;