import { Request, Response } from "express";
import { Users, CreateToken } from "../data/models/user.model";

export const CreateAccount = async (req: Request, res: Response) => {
    const body = req.body;

    try {
        const user = await Users.createUser(body);

        const { password, ...safeUser } = user.toObject();

        res.status(201).json({
            data: safeUser,
            status: "Account created successfully"
        });

    } catch (error: any) {
        console.log(error);

        res.status(400).json({
            message: "Error creating account",
            data: null
        });
    }
};

export const Login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        const user = await Users.login(email, password);

        const token = CreateToken(user);

        const { password: userPassword, ...safeUser } = user.toObject();

        res.status(200).json({
            data: safeUser,
            token: token,
            status: "Login successful"
        });

    } catch (error: any) {
        console.log(error);

        res.status(401).json({
            message: "Invalid email or password",
            data: null
        });
    }
};