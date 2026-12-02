import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { ILoginPayload, ISignupPayload } from "./auth.interface";
import jwt from "jsonwebtoken";
import config from "../../config";
import AppError from "../../utils/appError";

const signupUser = async (payload: ISignupPayload) => {
    const {
        name,
        email,
        password,
        role = "attendee"
    } = payload;

    if (role !== "attendee" && role !== "organizer") {
        throw new AppError(400, "Invalid role");
    }

    const existingUser = await pool.query(
        `SELECT id FROM users WHERE email = $1`,
        [email]
    );

    if (existingUser.rows.length > 0) {
        throw new AppError(409, "Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        `
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, $4)
        RETURNING id, name, email, role, created_at, updated_at
        `,
        [name, email, hashedPassword, role]
    );

    return result.rows[0];
};

const loginUser = async (payload: ILoginPayload) => {
    const { email, password } = payload;

    // Find user by email
    const result = await pool.query(
        `SELECT * FROM users WHERE email = $1`,
        [email]
    );

    if (result.rows.length === 0) {
        throw new AppError(401, "Invalid email or password");
    }

    const user = result.rows[0];

    const isPasswordMatched = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordMatched) {
        throw new AppError(401, "Invalid email or password");
    }

    // Generate JWT Token
    const token = jwt.sign(
        {
            id: user.id,
            role: user.role,
        },
        config.jwt_secret,
        {
            expiresIn: "1d",
        }
    );

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
};

export const authService = {
    signupUser,
    loginUser,
}