import mongoose from 'mongoose';

const MONGO_URI = "mongodb+srv://arijit_db:arijit_db@cluster0.hiznnmm.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

const connectToDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI);
    } catch (error) {
        console.log("Error connecting to database: ", error);
        process.exit(1)
    }
}

export default connectToDatabase;