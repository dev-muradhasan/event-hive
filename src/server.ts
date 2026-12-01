import express, { type Request, type Response } from "express"
import config from "./config";
import createTables, { pool } from "./config/db";
const app = express();
const port = config.port;



const startServer = async () => {
    try {
        await pool.query("SELECT NOW()");
        console.log("Database connected successfully!");

        await createTables();

    } catch (error) {
        console.error("Server startup failed:", error);
    }
};

startServer();


app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${config.port}`);
});