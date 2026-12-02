# EventHive – Event Management API

EventHive is a RESTful Event Management API built with Node.js, Express.js, TypeScript, and PostgreSQL. It allows users to discover events, create events, book tickets, manage bookings, and handle event-related operations with role-based authorization.

## Live API

**Base URL:** https://event-hive-beige-two.vercel.app/

## Features

- User registration and login
- JWT-based authentication
- Role-based authorization (Attendee and Organizer)
- Create, read, update, and delete events
- Search events by title and description
- Book event tickets
- View personal bookings
- Cancel bookings and restore available seats
- Centralized error handling
- Password hashing with bcryptjs
- PostgreSQL database integration

## Technology Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- pg (Node PostgreSQL client)
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- CORS
- tsup

## Project Structure

```text
src/
├── config/
│   ├── db.ts
│   └── index.ts
├── middleware/
│   ├── auth.middleware.ts
│   ├── error.middleware.ts
│   └── role.middleware.ts
├── modules/
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.interface.ts
│   │   ├── auth.route.ts
│   │   └── auth.service.ts
│   ├── booking/
│   │   ├── booking.controller.ts
│   │   ├── booking.interface.ts
│   │   ├── booking.route.ts
│   │   └── booking.service.ts
│   └── event/
│       ├── event.controller.ts
│       ├── event.interface.ts
│       ├── event.route.ts
│       └── event.service.ts
├── types/
│   └── express.d.ts
├── utils/
│   └── appError.ts
├── app.ts
└── server.ts
```

## Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd event-hive
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=7000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

### 5. Run the development server

```bash
npm run dev
```

### 6. Build the project

```bash
npm run build
```

### 7. Start the production server

```bash
npm start
```

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | Secret key for JWT |
| JWT_EXPIRES_IN | JWT expiration time |

## API Documentation

All API endpoints use the following base path:

```text
/api/v1
```

### Authentication

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/signup` | Register a new user | Public |
| POST | `/auth/login` | Login user | Public |

**Signup Request Body**

```json
{
  "name": "Murad",
  "email": "murad@example.com",
  "password": "123456",
  "role": "organizer"
}
```

The `role` field is optional. The default role is `attendee`. Supported roles are `attendee` and `organizer`.

**Login Request Body**

```json
{
  "email": "murad@example.com",
  "password": "123456"
}
```

### Events

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/events` | Create an event | Organizer |
| GET | `/events` | Get all events | Public |
| GET | `/events?search=keyword` | Search events | Public |
| GET | `/events/:id` | Get single event | Public |
| PATCH | `/events/:id` | Update an event | Organizer (Owner) |
| DELETE | `/events/:id` | Delete an event | Organizer (Owner) |

**Create Event Request Body**

```json
{
  "title": "Backend Development Workshop",
  "description": "Learn backend development with Node.js and Express.",
  "category": "Technology",
  "date": "2027-01-15T10:00:00.000Z",
  "location": "Dhaka, Bangladesh",
  "total_seats": 50,
  "price": 500
}
```

### Bookings

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/bookings` | Create a booking | Authenticated |
| GET | `/bookings` | Get logged-in user's bookings | Authenticated |
| PATCH | `/bookings/:id/cancel` | Cancel a booking | Booking Owner |

**Create Booking Request Body**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

### Authentication Header

For protected routes, include the JWT token in the request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Error Handling

The API uses centralized error handling with consistent JSON responses.

**Success Response**

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

**Error Response**

```json
{
  "success": false,
  "message": "Error message"
}
```

## Deployment

The backend API is deployed on Vercel.

**Live URL:** https://event-hive-beige-two.vercel.app/

## Interview Video

**Video Link:** [https://drive.google.com/file/d/1qxQpQPCH9Bx_CcRJy3MIYblfmYbakC8l/view?usp=sharing]

## Author

**Murad Hasan**

Diploma in Computer Science & Technology (CST), RPI.

GitHub: [https://github.com/dev-muradhasan]

---

⭐ If you find this project useful, feel free to explore the repository!
