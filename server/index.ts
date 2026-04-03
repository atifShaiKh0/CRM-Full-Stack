import express, { Request, Response } from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

/* ROUTE IMPORTS */
import projectRoutes from "./src/routes/projectRoute";
import taskRoutes from "./src/routes/taskRoute";
import searchRoutes from "./src/routes/searchRoute"
import userRoutes from "./src/routes/userRoutes"
import teamRoutes from "./src/routes/teamRoutes"


/* CONFIGURATIONS */
dotenv.config();
const app = express();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());


/* ROUTES */

app.use("/projects", projectRoutes);
app.use("/tasks", taskRoutes);

app.use("/search", searchRoutes)
app.use("/users", userRoutes);
app.use("/teams", teamRoutes);


const port = Number(process.env.PORT) || 5000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})