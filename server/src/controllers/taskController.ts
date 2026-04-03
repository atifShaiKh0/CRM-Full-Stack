import { Request, Response } from "express";

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getTasks = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;

    if (!projectId) {
      return res.status(400).json({ message: "Project ID is required" });
    }

    const tasks = await prisma.task.findMany({
      where: {
        projectId: Number(projectId),
      },
      include: {
        author: true,
        assignee: true,
        comments: true,
        attachments: true,
      },
    });
    res.json(tasks);
  } catch (error) {
    console.log("getting tasks", error);
    res.status(500).send({ message: "while fetching tasks" });
  }
};

export const createTask = async (req: Request, res: Response) => {
  const {
    title,
    description,
    status,
    priority,
    tags,
    startDate,
    dueDate,
    points,
    projectId,
    authorUserId,
    assignedUserId,
  } = req.body;

  try {
    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        status,
        priority,
        tags,
        startDate,
        dueDate,
        points,
        projectId,
        authorUserId,
        assignedUserId,
      },
    });

    return res.status(201).json(newTask);
  } catch (err) {
    console.log("creating task: ", err);
    res.status(500).send({ message: "while creating task" });
  }
};

export const updateTaskStatus = async (req: Request, res: Response) => {
  const { taskId } = req.params;
  const { status } = req.body;

  try {
    const updatedTask = await prisma.task.update({
      where: {
        id: Number(taskId),
      },
      data: {
        status: status,
      }
    });

    console.log("updated Task successfuly")
    res.json(updatedTask);
  } catch (err) {
    console.log("updating task", err);
    return res.status(500).json({ message: "while updating task " });
  }
};


export const getUserTasks = async (
  req: Request,
  res: Response
) => {
  const { userId } = req.params;
  try{

    const tasks = await prisma.task.findMany({
      where : {
        OR: [
          { authorUserId: Number(userId) },
          { assignedUserId: Number(userId) },
        ],
      },
      include: {
        author: true,
        assignee: true,
      },
    });

    res.json(tasks);

  }
  catch(err: any){
    res.status(500).json({ message:  `Error fetching user tasks: ${err.message } ` });
  }
}