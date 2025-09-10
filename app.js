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

// Routes
app.use("/api/v1/auth", authRouter)
app.use("/api/v1/student", studentRouter)
app.use("/api/v1/teacher", teacherRouter)
app.use("/api/v1/course", courseRouter)
app.use("/api/v1/attendance", attendanceRouter)
app.use("/api/v1/result", resultRouter)

connectToDatabase().then(() =>
    app.get('/', (req, res) => {
    res.send("MongoDB connection successful! Education backend is up and running...")
}))


app.listen(PORT, () =>
    console.log(`Education backend running on http://localhost:${PORT}`));

export default app