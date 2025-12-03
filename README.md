## Doctor Appointment Management Portal (Mini Version)

MERN mini-project for managing doctor appointments with separate `client` and `server` folders.

### Features

- **List Doctors**: View doctor name, specialization and consultation fee.
- **Book Appointment**: Patient can book by entering name, selecting doctor, date and time.
- **View Appointments**: Simple table of all booked appointments.
- **Validations**: Required field checks on the booking form.

### Tech Stack

- **Frontend**: React (Vite), React Router.
- **Backend**: Node.js, Express.
- **Database**: MongoDB with Mongoose.

---

### 1. Setup Instructions

From your project root (`DoctorApp`):

#### Install Server Dependencies & Env

```bash
cd server
npm install
```

Create a `.env` file in `server` with:

```env
MONGO_URI=mongodb://127.0.0.1:27017/doctor_appointments
PORT=5000
```

Start the server:

```bash
npm run dev
# or
npm start
```

Server runs on `http://localhost:5000`.

#### Install Client Dependencies & Env

```bash
cd ../client
npm install
```

Create a `.env` file in `client` with:

```env
VITE_API_BASE=http://localhost:5000
```

Then start the client:

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

---

### 2. Pages / Navigation

- **Doctors (`/`)**: Displays list of doctors (Name, Specialization, Fee).
- **Book Appointment (`/book`)**: Form with validations:
  - Patient Name (required)
  - Doctor (required select)
  - Date (required)
  - Time (required)
- **Appointments (`/appointments`)**: Table with patient name, doctor, specialization, date, and time.

---

### 3. API Endpoints (Server)

- **GET** `/api/doctors`  
  Returns list of doctors.

- **GET** `/api/appointments`  
  Returns list of all appointments (with populated doctor information).

- **POST** `/api/appointments`  
  Request body:

  ```json
  {
    "patientName": "John Doe",
    "doctorId": "<doctor ObjectId>",
    "date": "2025-12-03",
    "time": "10:30"
  }
  ```

  On success returns the created appointment.

---

This structure and code should satisfy the mini assignment requirements using the MERN stack with clear separation between `client` and `server`.


