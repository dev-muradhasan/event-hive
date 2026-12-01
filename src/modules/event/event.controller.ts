import { Request, Response } from "express";
import { eventService } from "./event.service";

const createEventController = async (
    req: Request,
    res: Response
) => {
    try {
        const organizerId = req.user!.id;

        const result = await eventService.createEvent(req.body, organizerId);

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result
        });

    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

export const getAllEventsController = async (
    req: Request,
    res: Response
) => {
    try {
        const search = req.query.search as string | undefined;

        const result = await eventService.getAllEvents(search);

        res.status(200).json({
            success: true,
            message: result.length > 0
                ? "Events retrieved successfully"
                : "No events found",
            data: result
        });

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSingleEventController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid event ID"
            });
        }

        const result = await eventService.getSingleEvent(id);

        res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: result
        });

    } catch (error: any) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

const updateEventController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const organizerId = req.user!.id;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid event ID"
            });
        }

        const result = await eventService.updateEvent(
            id,
            organizerId,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: result
        });

    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const deleteEventController = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id);
        const organizerId = req.user!.id;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid event ID"
            });
        }

        await eventService.deleteEvent(id, organizerId);

        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: null
        });

    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


export const eventController = {
    createEventController,
    getAllEventsController,
    getSingleEventController,
    updateEventController,
    deleteEventController,
}