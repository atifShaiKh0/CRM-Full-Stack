import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


export const getProjects = async (
    req : Request,
    res : Response
) => {
    try {
        const projects = await prisma.project.findMany();
        res.json(projects);

    }

    catch(error: any){
        res.status(500).json({ message : "Error fetching projects" });
    }
}


export const createProject = async (
    req: Request, 
    res: Response
) => {

    const { name, description, startDate, endDate } = req.body;
    try{

        const newProject = await prisma.project.create({
            data : {
                name,
                description,
                startDate: startDate ? new Date(startDate) : null,
                endDate: endDate ? new Date(endDate) : null
            },
        })
        res.status(201).json(newProject);

    }
    catch(error: any){
        console.log("While Creating project : ", error);
        res.status(500).json({ message: "Error creating the project" });
    }

}