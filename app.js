import express from 'express'
import cors from 'cors'
import dotenv from "dotenv";
import authRouter from "./routes/auth.routes.js";
import studentRouter from "./routes/student.routes.js";
import teacherRouter from "./routes/teacher.routes.js";
import courseRouter from "./routes/course.routes.js";
import attendanceRouter from "./routes/attendance.routes.js";
import resultRouter from "./routes/result.routes.js";
import connectToDatabase from "./database/mongodb.js";

const app = express();

// CORS configuration
app.use(cors({
    origin: [
        'http://localhost:3000',
        'http://localhost:9002',
        'https://edusmart-hub.vercel.app', // Add your production frontend URL here
        'https://*.vercel.app' // Allow all Vercel deployments
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Additional CORS headers for preflight requests
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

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