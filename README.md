EventSphere – MERN Event Management Platform

A full-stack Event Management Application built using the MERN Stack that allows users to discover, search, filter, register, and manage event registrations efficiently.
This platform provides a seamless Event Discovery Experience with secure authentication, dynamic data handling, and scalable database design.

🚀 Live Demo
Frontend (Vercel): https://your-frontend-link.vercel.app
Backend (Render): https://your-backend-link.onrender.com

📌 Features
🔐 Authentication
User Registration
User Login
Password hashing using bcryptjs
JWT-based authentication
Protected routes for authenticated users

🎟️ Event Listings
Users can:
Browse available events
View detailed event information
Register for events
Cancel event registrations
Each event contains:
Event Name
Organizer
Location
Date & Time
Description
Available Seats / Capacity
Category / Tags

🔎 Event Discovery Experience
Real-time search (case-insensitive)
Filter by category
Filter by location
Dynamic event fetching
Seat availability updates
Maintains browsing state across navigation

📊 User Dashboard
Users can view:
List of registered events
Upcoming events (date > today)
Past events (date < today)

🏗️ Tech Stack
Frontend
React.js (Functional Components & Hooks)
Context API for global state management
React Router DOM
Axios

Backend
Node.js
Express.js
MongoDB (Mongoose ODM)
JWT (jsonwebtoken)
bcryptjs
dotenv
cors
Deployment

Frontend: Vercel
Backend: Render
Database: MongoDB Atlas

🗂️ Project Structure
bellcorp-event-portal/
├── backend/          (Node.js + Express)
│   ├── models/       (User, Event, Registration)
│   ├── controllers/  (Auth, Event, Registration logic)
│   ├── routes/       (API endpoints)
│   ├── middleware/   (JWT verification)
│   ├── config/       (Database connection)
│   └── server.js
├── frontend/         (React + Vite)
│   ├── src/
│   │   ├── pages/    (Home, Events, Dashboard, etc.)
│   │   ├── components/ (Navbar, EventCard, etc.)
│   │   ├── context/  (AuthContext)
│   │   └── api/      (Axios client & endpoints)
│   └── package.json
└── Documentation files (README, guides, etc.)

🧠 Database Design
User Schema
name
email (unique)
password (hashed)
Event Schema
name
organizer
location
date
description
capacity
availableSeats
category
Registration Schema
userId (ref: User)
eventId (ref: Event)
registeredAt
Relationship:

User → Registration → Event

⚙️ Installation & Setup
1️⃣ Clone Repository
git clone https://github.com/your-username/eventsphere.git
cd eventsphere

2️⃣ Backend Setup
cd server
npm install


Create .env file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Run backend:
npm run dev

3️⃣ Frontend Setup
cd client
npm install

Create .env:
REACT_APP_BASE_URL=http://localhost:5000
Run frontend:
npm start
🔑 API Endpoints
Auth
POST /api/auth/register
POST /api/auth/login
Events
GET /api/events
GET /api/events/:id

Registrations
POST /api/register/:eventId
DELETE /api/register/:eventId
GET /api/user/registrations

🛡️ Security Features
Password hashing (bcryptjs)
JWT authentication
Protected routes middleware
Backend validation for event capacity
Prevent duplicate registrations

🎥 Video Walkthrough
The project walkthrough includes:
Full demo of user flow
Backend code explanation
Database schema explanation
Frontend state management explanation
Drive link: (Add your video link here)

🌟 Key Highlights
Scalable MongoDB schema design
Efficient search using regex
Real-time seat availability management
Clean and modular folder structure
Production-ready deployment

👩‍💻 Author
Neeraja
GitHub: https://github.com/NEERAJ-NEERU
Email: neeraja7079@gamil.com
