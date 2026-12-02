import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware";
import { bookingController } from './booking.controller';

const bookingRouter = Router()

bookingRouter.post("/", authMiddleware, bookingController.createBookingController)
bookingRouter.get("/my-bookings", authMiddleware, bookingController.getMyBookingsController)
bookingRouter.patch("/:id/cancel", authMiddleware, bookingController.cancelBookingController)

export default bookingRouter