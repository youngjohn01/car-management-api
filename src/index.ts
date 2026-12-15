import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import CarRouter from "./router/car.router";
import UserRouter from "./router/user.router";

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API routes
app.use("/cars", CarRouter);
app.use("/users", UserRouter);

// Server port
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);

        console.log("MongoDB connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Database connection failed:", error);
        process.exit(1);
    }
};

startServer();