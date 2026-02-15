# Bellcorp Event Portal - Backend

Backend API for the Event Management Application built with Node.js, Express, and MongoDB.

## Features

- User authentication with JWT
- Event browsing with search and filtering
- Event registration and management
- User dashboard with upcoming and past events
- Pagination support for large event collections

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Installation

1. Clone the repository
2. Navigate to backend directory
3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory with the following variables:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bellcorp-events?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   NODE_ENV=development
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Seed Database with Sample Events
```bash
npm run seed
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Events
- `GET /api/events` - Get all events (with search & filter)
- `GET /api/events/:id` - Get single event
- `GET /api/events/:id/availability` - Check event availability
- `POST /api/events` - Create new event (Protected)
- `PUT /api/events/:id` - Update event (Protected)
- `DELETE /api/events/:id` - Delete event (Protected)

### Registrations
- `POST /api/registrations` - Register for event (Protected)
- `DELETE /api/registrations/:eventId` - Cancel registration (Protected)
- `GET /api/registrations/user/events` - Get user's registrations (Protected)
- `GET /api/registrations/:eventId/check` - Check if registered (Protected)

## Query Parameters

### Events List
- `search` - Search by event name or description
- `category` - Filter by category
- `location` - Filter by location
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

Example: `/api/events?search=React&category=Technology&location=San Francisco&page=1&limit=10`

## Project Structure

```
backend/
├── config/
│   └── db.js              # Database connection
├── controllers/
│   ├── authController.js  # Authentication logic
│   ├── eventController.js # Event logic
│   └── registrationController.js # Registration logic
├── middleware/
│   └── auth.js            # JWT verification
├── models/
│   ├── User.js            # User schema
│   ├── Event.js           # Event schema
│   └── Registration.js    # Registration schema
├── routes/
│   ├── authRoutes.js      # Auth endpoints
│   ├── eventRoutes.js     # Event endpoints
│   └── registrationRoutes.js # Registration endpoints
├── server.js              # Main server file
├── seed.js                # Database seeding script
├── package.json
├── .env
└── .gitignore
```

## Database Design

### User Schema
- `name` - User's full name
- `email` - Unique email address
- `password` - Hashed password
- `timestamps` - Created and updated timestamps

### Event Schema
- `name` - Event name
- `organizer` - Organizer name
- `location` - Event location
- `date` - Event date
- `time` - Event time
- `description` - Event description
- `capacity` - Total capacity
- `registeredCount` - Number of registrations
- `category` - Event category
- `image` - Event image URL
- `timestamps` - Created and updated timestamps

### Registration Schema
- `userId` - Reference to User
- `eventId` - Reference to Event
- `registrationDate` - Registration timestamp
- `timestamps` - Created and updated timestamps

## Key Features Explained

### Authentication Flow
1. User registers with name, email, password
2. Password is hashed with bcryptjs
3. User can login with email and password
4. JWT token is issued on successful login
5. Token is used in Authorization header for protected routes

### Event Search & Filter
- Text search using MongoDB regex
- Filter by category and location
- Pagination for handling large datasets
- Events sorted by date

### Registration Management
- Prevents duplicate registrations
- Checks event capacity before registration
- Maintains registered count on Event
- Users can view their registrations
- Separates upcoming and past events

## Environment Variables

```
MONGODB_URI        - MongoDB connection string
JWT_SECRET         - Secret key for JWT tokens
PORT               - Server port (default: 5000)
NODE_ENV           - Environment (development/production)
```

## Error Handling

All API responses follow this format:

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error message"
}
```

## Security Considerations

- Passwords are hashed with bcryptjs
- JWT tokens expire after 7 days
- Protected routes require valid JWT token
- CORS enabled for frontend integration
- Input validation on all endpoints
- Unique email constraint in User model
