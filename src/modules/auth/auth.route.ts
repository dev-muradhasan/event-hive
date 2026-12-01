import { Router } from "express";
import { authController, signupController } from "./auth.controller";
import authMiddleware from "../../middleware/auth.middleware";

const authRouter = Router();

authRouter.post("/signup", authController.signupController);
authRouter.post("/login", authController.loginController);
authRouter.get("/profile", authMiddleware, authController.getProfile);

export default authRouter;