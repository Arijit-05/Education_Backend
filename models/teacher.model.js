import mongoose from "mongoose";

const TeacherSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [ true, "Name is required" ],
        trim: true,
        minlength: 3,
        maxlength: 50,
    },
    email: {
        type: String,
        required: [ true, "Email is required" ],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, 'Please enter a valid email address']
    },
    password: {
        type: String,
        required: [ true, "Password is required" ],
        minlength: 6
    },
    subject: {
        type: String,
        required: function () {
            return this.role !== "admin"; // required only if not admin
        }
    },
    role: {
        type: String,
        required: [ true, "Role is required" ],
        enum: ["subjectTeacher", "classTeacher", "admin"]
    }
}, { timestamps: true })

const Teacher = mongoose.model("Teacher", TeacherSchema);

export default Teacher;