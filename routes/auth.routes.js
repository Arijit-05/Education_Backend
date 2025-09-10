import { Router } from 'express';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Student from "../models/student.model.js";
import Teacher from "../models/teacher.model.js";
import { JWT_SECRET } from "../config/env.js";

const authRouter = Router();

// SIGN UP
authRouter.post('/sign-up', async (req, res) => {
    try {
        const { name, email, password, role, subject, class: studentClass, rollNumber, parentContact } = req.body;

        // Allowed roles
        const validRoles = ["student", "subjectTeacher", "classTeacher", "admin"];
        if (!validRoles.includes(role)) {
            return res.status(400).json({ error: "Invalid role" });
        }

        // Check duplicate user
        let existing = role === "student"
            ? await Student.findOne({ email })
            : await Teacher.findOne({ email });

        if (existing) {
            return res.status(400).json({ error: "User already exists" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        let user;
        if (role === "student") {
            user = new Student({
                name,
                email,
                password: hashedPassword,
                role,
                class: studentClass,
                rollNumber,
                parentContact
            });
        } else {
            user = new Teacher({
                name,
                email,
                password: hashedPassword,
                role,
                subject: role !== "admin" ? subject : null // admin doesn't need subject
            });
        }

        await user.save();
        res.status(201).json({ message: `${role} registered successfully` });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// SIGN IN
authRouter.post('/sign-in', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Try to find user in students, then teachers
        let user = await Student.findOne({ email }) || await Teacher.findOne({ email });

        if (!user) return res.status(404).json({ error: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password || "");
        if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

        // Create JWT
        const token = jwt.sign(
            { id: user._id, role: user.role },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            token,
            role: user.role,
            user: { id: user._id, name: user.name, email: user.email }
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// SIGN OUT
authRouter.post('/sign-out', (req, res) => {
    res.json({ message: "Sign out successful (clear token in client)" });
});

export default authRouter;
