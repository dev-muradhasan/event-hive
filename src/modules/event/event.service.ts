import { pool } from "../../config/db";
import { IEventPayload } from "./event.interface";

const createEvent = async (
    payload: IEventPayload,
    organizerId: number
) => {
    const {
        title,
        description,
        category,
        date,
        location,
        total_seats,
        price
    } = payload;

    const existingEvent = await pool.query(
        `
    SELECT id FROM events
    WHERE title = $1
    AND organizer_id = $2
    `,
        [title, organizerId]
    );

    if (existingEvent.rows.length > 0) {
        throw new Error("You have already created this event");
    }

    const result = await pool.query(
        `
        INSERT INTO events (
            title,
            description,
            category,
            date,
            location,
            total_seats,
            available_seats,
            price,
            organizer_id
        )
        VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
        RETURNING *
        `,
        [
            title,
            description,
            category,
            date,
            location,
            total_seats,
            price,
            organizerId
        ]
    );

    return result.rows[0];
};

const getAllEvents = async (search?: string) => {
    let query = `
        SELECT *
        FROM events
    `;

    const values: string[] = [];

    if (search) {
        query += `
            WHERE title ILIKE $1
            OR description ILIKE $1
        `;

        values.push(`%${search}%`);
    }

    query += ` ORDER BY created_at DESC`;

    const result = await pool.query(query, values);

    return result.rows;
};

const getSingleEvent = async (id: number) => {
    const result = await pool.query(
        `
        SELECT
            events.*,
            users.name AS organizer_name,
            users.email AS organizer_email
        FROM events
        JOIN users ON events.organizer_id = users.id
        WHERE events.id = $1
        `,
        [id]
    );

    if (result.rows.length === 0) {
        throw new Error("Event not found");
    }

    return result.rows[0];
};

const updateEvent = async (
    id: number,
    organizerId: number,
    payload: Partial<IEventPayload>
) => {
    const eventResult = await pool.query(
        `SELECT * FROM events WHERE id = $1`,
        [id]
    );

    if (eventResult.rows.length === 0) {
        throw new Error("Event not found");
    }

    const event = eventResult.rows[0];

    if (event.organizer_id !== organizerId) {
        throw new Error("You are not allowed to update this event");
    }

    const {
        title,
        description,
        category,
        date,
        location,
        total_seats,
        price
    } = payload;

    let availableSeats = event.available_seats;

    if (total_seats !== undefined) {
        const soldTickets = event.total_seats - event.available_seats;

        if (total_seats < soldTickets) {
            throw new Error("Total seats cannot be less than sold tickets");
        }

        availableSeats = total_seats - soldTickets;
    }

    const result = await pool.query(
        `
        UPDATE events
        SET
            title = COALESCE($1, title),
            description = COALESCE($2, description),
            category = COALESCE($3, category),
            date = COALESCE($4, date),
            location = COALESCE($5, location),
            total_seats = COALESCE($6, total_seats),
            available_seats = $7,
            price = COALESCE($8, price),
            updated_at = NOW()
        WHERE id = $9
        RETURNING *
        `,
        [
            title,
            description,
            category,
            date,
            location,
            total_seats,
            availableSeats,
            price,
            id
        ]
    );

    return result.rows[0];
};

const deleteEvent = async (id: number, organizerId: number) => {
    const eventResult = await pool.query(
        `SELECT * FROM events WHERE id = $1`,
        [id]
    );

    if (eventResult.rows.length === 0) {
        throw new Error("Event not found");
    }

    const event = eventResult.rows[0];

    if (event.organizer_id !== organizerId) {
        throw new Error("You are not allowed to delete this event");
    }

    const bookingResult = await pool.query(
        `
        SELECT id FROM bookings
        WHERE event_id = $1 AND status = 'confirmed'
        `,
        [id]
    );

    if (bookingResult.rows.length > 0) {
        throw new Error("Cannot delete event with confirmed bookings");
    }

    await pool.query(
        `DELETE FROM events WHERE id = $1`,
        [id]
    );

    return null;
};



export const eventService = {
    createEvent,
    getAllEvents,
    getSingleEvent,
    updateEvent,
    deleteEvent,
}