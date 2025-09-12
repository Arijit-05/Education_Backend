import express from 'express'

import dotenv from "dotenv";

import {PORT} from './config/env.js'
import authRouter from "./routes/auth.routes.js";
import studentRouter from "./routes/student.routes.js";
import teacherRouter from "./routes/teacher.routes.js";
import courseRouter from "./routes/course.routes.js";
import attendanceRouter from "./routes/attendance.routes.js";
import resultRouter from "./routes/result.routes.js";
import connectToDatabase from "./database/mongodb.js";

const app = express();

app.use(express.json());
dotenv.config();

connectToDatabase().then(() => {
    console.log("MongoDB connection successful!");
}).catch(err => {
    console.error("MongoDB connection failed:", err);
});

// Routes
app.get('/', (req, res) => {
    res.send("MongoDB connected. Education backend is up and running...");
});
app.use("/api/v1/auth", authRouter)
app.use("/api/v1/student", studentRouter)
app.use("/api/v1/teacher", teacherRouter)
app.use("/api/v1/course", courseRouter)
app.use("/api/v1/attendance", attendanceRouter)
app.use("/api/v1/result", resultRouter)

export default app