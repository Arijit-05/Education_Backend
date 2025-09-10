import { Router } from 'express';
import Teacher from "../models/teacher.model.js";
import { authMiddleware, roleMiddleware } from '../middlewares/auth.js';

const teacherRouter = Router();

// GET all teachers → only admin can see all
teacherRouter.get('/',
    authMiddleware, roleMiddleware(["admin"]),
    async (req, res) => {
        try {
            const teachers = await Teacher.find();
            res.json(teachers);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

// GET teacher by ID → teacher can see themselves OR admin can see anyone
teacherRouter.get('/:id',
    authMiddleware, roleMiddleware(["admin", "teacher"]),
    async (req, res) => {
        try {
            const teacher = await Teacher.findById(req.params.id);
            if (!teacher) return res.status(404).json({ error: "Teacher not found" });

            res.json(teacher);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

// ADD teacher → only admin
teacherRouter.post('/',
    authMiddleware, roleMiddleware(["admin"]),
    async (req, res) => {
        try {
            const teacher = new Teacher(req.body);
            await teacher.save();
            res.status(201).json(teacher);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
);

// UPDATE teacher → admin or the teacher themselves
teacherRouter.put('/:id',
    authMiddleware, roleMiddleware(["admin", "teacher"]),
    async (req, res) => {
        try {
            const teacher = await Teacher.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true, runValidators: true }
            );
            if (!teacher) return res.status(404).json({ error: "Teacher not found" });

            res.json(teacher);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

// DELETE teacher → only admin
teacherRouter.delete('/:id',
    authMiddleware, roleMiddleware(["admin"]),
    async (req, res) => {
        try {
            const teacher = await Teacher.findByIdAndDelete(req.params.id);
            if (!teacher) return res.status(404).json({ error: "Teacher not found" });

            res.json({ message: "Teacher deleted successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
);

export default teacherRouter;
