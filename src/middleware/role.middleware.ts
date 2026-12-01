import { Request, Response, NextFunction } from "express";

type UserRole = "attendee" | "organizer";

const authorizeRole = (...allowedRoles: UserRole[]) => {
    return (req: Request, res: Response, next: NextFunction) => {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized access"
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized"
            });
        }

        next();
    };
};

export default authorizeRole;