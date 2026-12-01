import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
import type { ISignupPayload } from "./auth.interface";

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

export default signupUser;