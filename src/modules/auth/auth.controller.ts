import { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service";
import { ISignupPayload } from "./auth.interface";
import bcrypt from "bcryptjs";
import { pool } from "../../config/db";

const signupController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await authService.signupUser(req.body);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const loginController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const result = await authService.loginUser(req.body);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        });
    } catch (error: any) {
       next(error)
    }
};


    const getProfile = (req: Request, res: Response) => {
    const userId = req.user?.id;
    const userRole = req.user?.role;

    res.json({
        success: true,
        data: {
            userId,
            userRole
        }
    });
};

export const authController = {
    signupController,
    loginController,
    getProfile,
}