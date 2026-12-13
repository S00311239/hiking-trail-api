import { Schema, model } from 'mongoose';
import { z } from 'zod';

export interface IUser {
    name: string;
    email: string;
    passwordHash: string;
}

const userSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true, select: false }
});

export const UserModel = model<IUser>('User', userSchema);

export const registerZSchema = z.object({
    name: z.string().min(1),
    email: z.email().toLowerCase(),
    password: z.string().min(6).max(64),
});

export const loginZSchema = z.object({
    email: z.email().toLowerCase(),
    password: z.string().min(6).max(64),
});