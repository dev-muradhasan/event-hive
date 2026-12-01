import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { ILoginPayload, ISignupPayload } from "./auth.interface";
import jwt from "jsonwebtoken";
import config from "../../config";

const signupUser = async (payload: ISignupPayload) => {
    const { name, email, password } = payload;

    // Check existing user
    const existingUser = await pool.query(
        `SELECT id FROM users WHERE email = $1`,
        [email]
    );

    if (existingUser.rows.length > 0) {
        throw new Error("Email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into database
    const result = await pool.query(
        `
        INSERT INTO users (name, email, password)
        VALUES ($1, $2, $3)
        RETURNING id, name, email, role, created_at
        `,
        [name, email, hashedPassword]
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
        throw new Error("Invalid email or password");
    }

    const user = result.rows[0];

    // Compare password
    const isPasswordMatched = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordMatched) {
        throw new Error("Invalid email or password");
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
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
        token,
    };
};

export const authService = {
    signupUser,
    loginUser,
}