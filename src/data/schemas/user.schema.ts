import { Schema } from "mongoose";
import { User } from "../../type/type";

export const UserSchema = new Schema<User>({
    name: {
        type: String,
        required: [true, "Please provide your name"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Please provide your email"],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Please provide your password"],
        minlength: [6, "Password must be at least 6 characters"]
    }
}, {
    timestamps: true
});