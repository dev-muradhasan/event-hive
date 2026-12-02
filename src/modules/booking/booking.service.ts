import { pool } from "../../config/db";
import AppError from "../../utils/appError";
import { IBookingPayload } from "./booking.interface";

const createBooking = async (
    payload: IBookingPayload,
    attendeeId: number
) => {
    const { event_id, tickets_booked } = payload;

    const eventResult = await pool.query(
        `SELECT * FROM events WHERE id = $1`,
        [event_id]
    );

    if (eventResult.rows.length === 0) {
        throw new AppError(404,"Event not found");
    }

    const event = eventResult.rows[0];

    if (new Date(event.date) <= new Date()) {
        throw new AppError(400,"This event has already passed");
    }

    if (event.organizer_id === attendeeId) {
        throw new AppError(403,"You cannot book your own event");
    }

    if (tickets_booked > event.available_seats) {
        throw new AppError(400, "Not enough seats available");
    }

    const totalPrice = tickets_booked * Number(event.price);

    const result = await pool.query(
        `
        INSERT INTO bookings (
            event_id,
            attendee_id,
            tickets_booked,
            total_price,
            status
        )
        VALUES ($1, $2, $3, $4, 'confirmed')
        RETURNING *
        `,
        [event_id, attendeeId, tickets_booked, totalPrice]
    );

    await pool.query(
        `
        UPDATE events
        SET available_seats = available_seats - $1,
            updated_at = NOW()
        WHERE id = $2
        `,
        [tickets_booked, event_id]
    );

    return result.rows[0];
};


const getMyBookings = async (attendeeId: number) => {
    const result = await pool.query(
        `
        SELECT
            bookings.id,
            bookings.tickets_booked,
            bookings.total_price,
            bookings.status,
            bookings.created_at,
            events.id AS event_id,
            events.title AS event_title,
            events.date AS event_date,
            events.location AS event_location
        FROM bookings
        JOIN events ON bookings.event_id = events.id
        WHERE bookings.attendee_id = $1
        ORDER BY bookings.created_at DESC
        `,
        [attendeeId]
    );

    return result.rows.map((booking) => ({
        id: booking.id,
        event: {
            id: booking.event_id,
            title: booking.event_title,
            date: booking.event_date,
            location: booking.event_location
        },
        tickets_booked: booking.tickets_booked,
        total_price: booking.total_price,
        status: booking.status,
        created_at: booking.created_at
    }));
};


const cancelBooking = async (
    bookingId: number,
    attendeeId: number
) => {
    const bookingResult = await pool.query(
        `SELECT * FROM bookings WHERE id = $1`,
        [bookingId]
    );

    if (bookingResult.rows.length === 0) {
        throw new AppError(404,"Booking not found");
    }

    const booking = bookingResult.rows[0];

    if (booking.attendee_id !== attendeeId) {
        throw new AppError(403,"You are not allowed to cancel this booking");
    }

    if (booking.status === "cancelled") {
        throw new AppError(409,"Booking is already cancelled");
    }

    const eventResult = await pool.query(
        `SELECT date FROM events WHERE id = $1`,
        [booking.event_id]
    );

    const event = eventResult.rows[0];

    if (new Date(event.date) <= new Date()) {
        throw new AppError(400,"Cannot cancel booking after event has passed");
    }

    const result = await pool.query(
        `
        UPDATE bookings
        SET status = 'cancelled',
            updated_at = NOW()
        WHERE id = $1
        RETURNING *
        `,
        [bookingId]
    );

    await pool.query(
        `
        UPDATE events
        SET available_seats = available_seats + $1,
            updated_at = NOW()
        WHERE id = $2
        `,
        [booking.tickets_booked, booking.event_id]
    );

    return result.rows[0];
};


export const bookingService = {
    createBooking,
    getMyBookings,
    cancelBooking,
}