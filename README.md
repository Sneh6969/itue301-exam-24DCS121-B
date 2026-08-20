# MedCare Plus — Hospital Appointment System

ITUE301 — Advanced Web Development Frameworks | Open-Book Practical Exam (Set A)
Roll Number: **24DCS121** | Batch: **B**

A basic hospital appointment system built with **React**, **Express.js**, and **MongoDB (Mongoose)**.

---

## Project Structure

```
itue301-exam-24dcs121-b/
├── frontend/          # React app (Vite)
│   ├── src/
│   │   ├── components/   # Navbar, AppointmentCard
│   │   └── pages/         # HomePage, DoctorsPage, BookingPage
│   └── package.json
├── backend/           # Express + Mongoose app
│   ├── models/         # Patient, Doctor, Appointment (Mongoose schemas)
│   ├── middleware/      # requestLogger, errorHandler
│   ├── routes/          # /api/v1 (in-memory), /api/v2 (MongoDB)
│   ├── data/             # in-memory doctors & appointments store
│   ├── scripts/           # mongooseDemo.js — validation demo script
│   ├── server.js
│   └── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## 1. Frontend Setup & Run

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173**.

Routes:
| Route | Page |
|---|---|
| `/` | HomePage |
| `/doctors` | DoctorsPage (fetches live data from the backend) |
| `/booking` | BookingPage (appointment booking form) |

> The frontend expects the backend to be running at `http://localhost:5000`.

---

## 2. Backend Setup & Run

```bash
cd backend
npm install
cp .env.example .env      # then fill in your MONGO_URI
npm start                 # or: node server.js
```

The API runs at **http://localhost:5000**.

### Endpoints

**Task 3 — In-memory API** (`/api/v1`)
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/doctors` | Returns all doctors |
| GET | `/api/v1/appointments` | Returns all appointments |
| POST | `/api/v1/appointments` | Creates a new appointment |

**Task 5 — MongoDB/Mongoose API** (`/api/v2`)
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v2/patients` | Creates a patient (validated) |
| GET | `/api/v2/patients` | Lists all patients |
| POST | `/api/v2/doctors` | Creates a doctor |
| GET | `/api/v2/doctors` | Lists all doctors |
| POST | `/api/v2/appointments` | Creates an appointment (references Patient & Doctor) |
| GET | `/api/v2/appointments` | Lists appointments (with populated patient/doctor) |

### Demonstrating the Mongoose schema (Task 5)

```bash
cd backend
npm run demo:mongoose
```

This script connects to MongoDB, creates a valid Patient/Doctor/Appointment, then
attempts to create a Patient with an invalid blood group to demonstrate validation
failure and a clean error response. Check the terminal output, then open MongoDB
Compass/Atlas to see the created documents.

---

## 3. MongoDB Setup

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (or run MongoDB locally).
2. Get your connection string, e.g.:
   ```
   mongodb+srv://<username>:<password>@<cluster-url>/medcareplus?retryWrites=true&w=majority
   ```
3. Paste it into `backend/.env` as `MONGO_URI`.
4. Whitelist your IP address in Atlas (Network Access) if using Atlas.

---

## 4. Required Environment Variables

Create `backend/.env` (see `.env.example`):

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

---

## Notes

- `/api/v1/*` uses in-memory arrays (Task 3) — data resets on server restart.
- `/api/v2/*` uses MongoDB via Mongoose (Task 5) — data persists.
- The two are intentionally kept separate per the exam's task boundaries.
