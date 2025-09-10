import { Router } from 'express';
import Student from "../models/student.model.js";
import { authMiddleware, roleMiddleware } from '../middlewares/auth.js';

const studentRouter = Router();

// GET all students → only admin
studentRouter.get('/',
    authMiddleware, roleMiddleware(["admin"]),
    async (req, res) => {
        try {
            const students = await Student.find();
            res.json(students);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

// GET student by ID → student can see themselves OR admin can see anyone
studentRouter.get('/:id',
    authMiddleware, roleMiddleware(["admin", "student"]),
    async (req, res) => {
        try {
            const student = await Student.findById(req.params.id);
            if (!student) return res.status(404).json({ error: "Student not found" });

            res.json(student);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

// ADD new student → only admin
studentRouter.post('/',
    authMiddleware, roleMiddleware(["admin"]),
    async (req, res) => {
        try {
            const student = new Student(req.body);
            await student.save();
            res.status(201).json(student);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
);

// UPDATE student info → admin or the student themselves
studentRouter.put('/:id',
    authMiddleware, roleMiddleware(["admin", "student"]),
    async (req, res) => {
        try {
            const student = await Student.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );
            if (!student) return res.status(404).json({ error: "Student not found" });

            res.json(student);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

// DELETE student → only admin
studentRouter.delete('/:id',
    authMiddleware, roleMiddleware(["admin"]),
    async (req, res) => {
        try {
            const student = await Student.findByIdAndDelete(req.params.id);
            if (!student) return res.status(404).json({ error: "Student not found" });

            res.json({ message: "Student deleted successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

export default studentRouter;
