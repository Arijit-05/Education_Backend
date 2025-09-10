import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [ true, "Name is required" ],
        trim: true,
        minlength: 3,
        maxlength: 50,
    },
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teacher"
    },
    students: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student"
        }]
}, { timestamps: true });

const Course = mongoose.model("Course", courseSchema);

export default Course;