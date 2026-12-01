import { Router } from "express";
import authMiddleware from "../../middleware/auth.middleware";
import authorizeRole from "../../middleware/role.middleware";
import { eventController } from "./event.controller";

const eventRouter = Router()

eventRouter.post('/', authMiddleware, authorizeRole('organizer'), eventController.createEventController);
eventRouter.get('/', eventController.getAllEventsController)
eventRouter.get("/:id", eventController.getSingleEventController);
eventRouter.patch("/:id", authMiddleware, authorizeRole('organizer'), eventController.updateEventController);
eventRouter.delete("/:id", authMiddleware, authorizeRole('organizer'), eventController.deleteEventController);

export default eventRouter