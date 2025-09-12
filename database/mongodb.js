import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
    throw new Error("MongoDB URI is required.")
}

const connectToDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI);
    } catch (error) {
        console.log("Error connecting to database: ", error);
        process.exit(1)
    }
}

export default connectToDatabase;