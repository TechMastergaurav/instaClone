import mongoose from "mongoose";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

export const isDbConnected = () => mongoose.connection.readyState === 1;

const cleanUri = (value) => value?.trim().replace(/^["']|["']$/g, "");

const connectDB = async () => {
    const uri = cleanUri(process.env.MONGO_URI || process.env.MONGODB_URI);
    if (!uri) {
        console.error("MONGO_URI is not set. Add it in Render Environment and restart the service.");
        return;
    }

    console.log("Connecting to MongoDB over IPv4...");

    try {
        await mongoose.connect(uri, {
            family: 4,
            serverSelectionTimeoutMS: 20000,
        });
        console.log("mongodb connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        setTimeout(connectDB, 8000);
    }
};

export default connectDB;
