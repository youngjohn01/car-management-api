import { Document, Types, Model } from "mongoose";

export interface Car extends Document {
    _id: Types.ObjectId;
    brand: string;
    _model: string;
    price: number;
    engine: string;
    wheels: string;
    type: "AUTOMATIC" | "MANUAL";
    year: number;
    milage: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateCarInput {
    brand: string;
    _model: string;
    price: number;
    engine: string;
    wheels: string;
    type: "AUTOMATIC" | "MANUAL";
    year: number;
    milage: number;
}

export type UpdateCarInput = Partial<CreateCarInput>;

export interface User extends Document {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateUserInput {
    name: string;
    email: string;
    password: string;
}

export interface UserModel extends Model<User> {
    createUser(payload: CreateUserInput): Promise<User>;
    login(email: string, password: string): Promise<User>;
}

export interface AuthUser {
    id: string;
    email: string;
    iat?: number;
    exp?: number;
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}