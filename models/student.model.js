import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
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
    class: {
        type: String,
        required: [ true, "Class is required" ],
        trim: true,
    },
    rollNumber: {
        type: String,
        required: [ true, "Roll number is required" ],
        trim: true,
        unique: true,
    },
    password: {
        type: String,
        required: [ true, "Password is required" ],
        minlength: 6
    },
    parentContact: {
        type: String,
        required: [ true, "Parent email address is required" ],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, 'Please enter a valid email address']
    },
    role: {
        type: String,
        enum: ["student"],
        default: "student"
    }
}, { timestamps: true })

const Student = mongoose.model("Student", StudentSchema);

export default Student;