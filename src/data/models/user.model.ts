import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { model } from "mongoose";

import { UserSchema } from "../schemas/user.schema";
import { User, UserModel, CreateUserInput } from "../../type/type";

export const CreateToken = (user: User) => {
    return jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET as string,
        {
            expiresIn: "1d"
        }
    );
};

UserSchema.statics.createUser = async function (
    payload: CreateUserInput
) {
    const hashedPassword = await bcrypt.hash(payload.password, 10);

    const user = await this.create({
        ...payload,
        password: hashedPassword
    });

    return user;
};

UserSchema.statics.login = async function (
    email: string,
    password: string
) {
    const user = await this.findOne({ email });

    if (!user) {
        throw Error("Auth error: invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw Error("Auth error: invalid credentials");
    }

    return user;
};


export const Users = model<User, UserModel>("user", UserSchema);