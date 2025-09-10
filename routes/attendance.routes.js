import { Router } from 'express';
import Attendance from "../models/attendance.model.js";

const attendanceRouter = Router();

// Mark attendance
attendanceRouter.post("/", async (req, res) => {
    try {
        const { student, course, status, date } = req.body;

        if (!student || !course || !status) {
            return res.status(400).json({ error: "Student, course, and status are required" });
        }

        // prevent duplicate entries for the same student, course, and date
        const existing = await Attendance.findOne({
            student,
            course,
            date: date ? new Date(date).setHours(0,0,0,0) : new Date().setHours(0,0,0,0)
        });

        if (existing) {
            return res.status(400).json({ error: "Attendance already marked for this student on this date" });
        }

        const attendance = new Attendance({
            student,
            course,
            status,
            date: date ? new Date(date) : new Date()
        });

        await attendance.save();
        res.status(201).json(attendance);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get attendance of a student on a specific date
attendanceRouter.get("/student/:id/date/:date", async (req, res) => {
    try {
        const { id, date } = req.params;
        const targetDate = new Date(date);
        targetDate.setHours(0,0,0,0);

        const record = await Attendance.findOne({
            student: id,
            date: {
                $gte: targetDate,
                $lt: new Date(targetDate).setDate(targetDate.getDate() + 1)
            }
        }).populate("course", "name");

        if (!record) return res.status(404).json({ message: "No attendance found for this date" });

        res.json(record);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get attendance of a student (all records)
attendanceRouter.get("/student/:id", async (req, res) => {
    try {
        const records = await Attendance.find({ student: req.params.id })
            .populate("course", "name");
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get attendance of a course (all records)
attendanceRouter.get("/course/:id", async (req, res) => {
    try {
        const records = await Attendance.find({ course: req.params.id })
            .populate("student", "name");
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default attendanceRouter;
