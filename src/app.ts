import express from "express";
import cors from "cors"
import authRouter from "./modules/auth/auth.route";
import eventRouter from "./modules/event/event.route";

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/v1/auth",  authRouter);
app.use("/api/v1/events", eventRouter);

export default app;