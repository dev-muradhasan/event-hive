import express, { NextFunction, Request, Response } from "express";
import cors from "cors"
import authRouter from "./modules/auth/auth.route";
import eventRouter from "./modules/event/event.route";
import bookingRouter from './modules/booking/booking.route';
import errorMiddleware from "./middleware/error.middleware";
import AppError from "./utils/appError";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/v1/auth",  authRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings", bookingRouter);

app.get('/', (req: Request, res: Response) => {
    res.status(200).send({
        success: true,
        message: "This is root route",
        author: "Murad Hasan"
    })
});

app.use((req: Request, res: Response, next: NextFunction) => {
    next(new AppError(404, `Route not found: ${req.originalUrl}`));
});

app.use(errorMiddleware);

export default app;