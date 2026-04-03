import { Request, Response, Router } from "express"


import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient();


export const getUsers = async (
    req : Request,
    res : Response
) => {
    try{

        const users = await prisma.user.findMany();
        return res.status(200).json(users);


    }
    catch(err) {
        return res.status(500).json({ message : "while getting users " , err } );
    }


}