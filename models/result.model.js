import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student"
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
    },
    marks: Number,
    grade: String
}, { timestamps: true });

const Result = mongoose.model("Result", resultSchema);

export default Result;