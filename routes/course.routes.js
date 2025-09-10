import { Router } from 'express';
import Course from "../models/course.model.js";

const courseRouter = Router();

courseRouter.get('/', async (req, res) => {
    try {
        const courses = await Course.find().populate("teacher");
        res.json(courses);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

courseRouter.get('/:id', async (req, res) => {
    try {
        const course = await Course.findById(req.params.id).populate("teacher");
        if (!course) return res.status(404).json({ error: "Course not found" });
        res.json(course);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

courseRouter.post('/', async (req, res) => {
    try {
        const course = new Course(req.body);
        await course.save();
        res.status(201).json(course);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

courseRouter.put('/:id', async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        if (!course) return res.status(404).json({ error: "Course not found" });
        res.json(course);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

courseRouter.delete('/:id', async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) return res.status(404).json({ error: "Course not found" });
        res.json({ message: "Course deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default courseRouter;