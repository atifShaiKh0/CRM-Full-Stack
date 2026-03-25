import { Router } from "express";

import { createTask, getTasks } from "../controllers/taskController";


const router = Router();

router.get("/:projectId", getTasks);
router.post("/", createTask);

export default router;