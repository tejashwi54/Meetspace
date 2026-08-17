# MeetSpace

A full-stack meeting room booking system built with React, Node.js, Express.js, and PostgreSQL.

## Features

- View and manage 3 meeting rooms
- Create bookings with date and time selection
- Automatic room assignment when a room is not selected
- Prevent overlapping bookings for the same room
- Prevent bookings for past time slots
- Support back-to-back bookings
- View bookings in a schedule timeline
- Cancel bookings with confirmation
- Responsive and modern dashboard UI

## Tech Stack

**Frontend:** React.js, Vite, Tailwind CSS, Axios  
**Backend:** Node.js, Express.js  
**Database:** PostgreSQL  
**Tools:** Git, GitHub, Nodemon

## Project Structure

```text
Meetspace/
├── backend/
├── frontend/
├── .gitignore
└── README.md

1. Clone the repository

git clone <your-repository-url>
cd Meetspace

2. Backend Setup
cd backend
npm install

Create a .env file:
PORT=5000
DATABASE_URL=postgresql://username:password@localhost:5432/meetspace
FRONTEND_URL=http://localhost:5173

Run database migration and seed the rooms:
npm run migrate
npm run seed

Start the backend:
npm run dev

Backend:
http://localhost:5000

3. Frontend Setup
Open a new terminal:

cd frontend
npm install
npm run dev

Frontend:
http://localhost:5173


Core Booking Logic

The system prevents overlapping bookings for the same room.

For example:

Room A: 10:00 AM - 11:00 AM

A booking from 10:30 AM - 11:30 AM will be rejected.

Back-to-back bookings are allowed:

Room A: 10:00 AM - 11:00 AM
Room A: 11:00 AM - 12:00 PM

When Any Available Room is selected, the backend checks room availability and automatically assigns an available room.

Production Build
cd frontend
npm run build
API Endpoints
Method	Endpoint	Description
GET	/api/rooms	Get all rooms
GET	/api/bookings?date=YYYY-MM-DD	Get bookings for a date
POST	/api/bookings	Create a booking
DELETE	/api/bookings/:id	Cancel a booking

Author
Tejashwi Bharti