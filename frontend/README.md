# Bellcorp Event Portal - Frontend

A modern React-based frontend for the Event Management Application. Users can discover, register, and manage event registrations with a seamless user experience.

## Features

- User authentication with secure login/register
- Browse and search events with filters
- View detailed event information
- Register and cancel event registrations
- Personal dashboard with upcoming and past events
- Responsive design for all devices
- Real-time capacity updates

## Tech Stack

- **React 19** - UI framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **Vite** - Build tool
- **CSS3** - Styling

## Installation

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` file with backend URL:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

## Running the Application

### Development Mode
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   ├── client.js           # Axios instance with interceptors
│   │   └── endpoints.js         # API endpoint functions
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation bar
│   │   ├── EventCard.jsx        # Event listing card
│   │   ├── LoadingSpinner.jsx   # Loading indicator
│   │   └── ProtectedRoute.jsx   # Route protection
│   ├── context/
│   │   └── AuthContext.jsx      # Authentication context & hooks
│   ├── pages/
│   │   ├── HomePage.jsx         # Home/landing page
│   │   ├── EventListingPage.jsx # Event browsing & search
│   │   ├── EventDetailPage.jsx  # Event details & registration
│   │   ├── DashboardPage.jsx    # User dashboard
│   │   ├── LoginPage.jsx        # Login page
│   │   └── RegisterPage.jsx     # Registration page
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   ├── index.css                # Global styles
│   └── App.css                  # App styles
├── .env.local                   # Environment variables
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Key Features Explained

### Authentication
- Uses JWT tokens stored in localStorage
- Automatic token injection in all API requests
- Protected routes require authentication
- Session persistence across page refreshes

### Event Discovery
- Real-time search by event name or description
- Filter by category and location
- Pagination for handling large event lists
- Live capacity updates

### User Dashboard
- View all registered events
- Separate upcoming and past events
- Quick registration/cancellation
- Event statistics and summary

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly interface
- Optimized for all screen sizes

## Environment Variables

```
VITE_API_BASE_URL    - Backend API base URL (default: http://localhost:5000/api)
```

## API Integration

All API calls are made through the `apiClient` which automatically:
- Adds authorization headers
- Handles request/response formatting
- Manages errors

## Deployment

### For Vercel:
1. Connect GitHub repository
2. Set environment variables
3. Deploy (automatic on push to main)

### For Netlify:
1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables
5. Deploy
