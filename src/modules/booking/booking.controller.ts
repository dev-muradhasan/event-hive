import { NextFunction, Request, Response } from "express";
import { bookingService } from './booking.service';

const createBookingController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const attendeeId = req.user!.id;

        const result = await bookingService.createBooking(req.body, attendeeId);

        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: result
        });

    } catch (error: any) {
        next(error)
    }
};


const getMyBookingsController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const attendeeId = req.user!.id;

        const result = await bookingService.getMyBookings(attendeeId);

        res.status(200).json({
            success: true,
            message: result.length > 0
                ? "Bookings retrieved successfully"
                : "No bookings found",
            data: result
        });

    } catch (error: any) {
        next(error)
    }
};


const cancelBookingController = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const bookingId = Number(req.params.id);
        const attendeeId = req.user!.id;

        if (!Number.isInteger(bookingId) || bookingId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking ID"
            });
        }

        const result = await bookingService.cancelBooking(bookingId, attendeeId);

        res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
            data: result
        });

    } catch (error: any) {
        next(error)
    }
};



export const bookingController = {
    createBookingController,
    getMyBookingsController,
    cancelBookingController,
}