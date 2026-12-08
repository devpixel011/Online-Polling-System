
import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://dipsandhital77_db_user:1lgHYp2kNvQDCFSA@polify.msm8utw.mongodb.net"
        );

        console.log("MongoDB connected successfully");

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};
