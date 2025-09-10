import { Router } from 'express';
import Result from '../models/result.model.js';

const resultRouter = Router();

resultRouter.post('/', async (req, res) => {
    try {
        const result = new Result(req.body);
        await result.save();
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

resultRouter.get('/student/:id', async (req, res) => {
    try {
        const results = await Result.find({ student: req.params.id }).populate("course");
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

resultRouter.get('/course/:id', async (req, res) => {
    try {
        const results = await Result.find({ student: req.params.id }).populate("course");
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default resultRouter;
