# Room Management App  

A simple Hotel Room Management application with:  
- **Backend** → Node.js + Express + MongoDB  
- **Frontend** → HTML + CSS + Vanilla JavaScript  

Features:  
- Get list of rooms (`GET /rooms`)  
- Add new room (`POST /rooms`)  
- Delete room (`DELETE /rooms/:id`)  

---

## Project Structure
```bash
room-management/
├── backend/                 # Backend (Node.js + Express + MongoDB)
│   ├── server.js
│   ├── models/
│   │   └── Room.js
│   ├── routes/
│   │   └── roomRoutes.js
│   ├── config/
│   │   └── db.js
│   └── package.json
└── frontend/                # Frontend (HTML, CSS, JS vanilla)
    ├── index.html
    ├── style.css
    └── script.js
```

---

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Database Setup
Make sure MongoDB is running locally and the database **room_management** already exists.  
If not, you can create it manually in `mongosh`:

```bash
mongosh
use room_management
db.createCollection("rooms")
```

### 3. Environment Variables
The `.env` file is already included in this repository, so you don't need to create it manually.  
It is configured to connect with the database from step 2:
```bash
MONGO_URI=mongodb://127.0.0.1:27017/room_management
PORT=3000
```

### 4. Run Server

```bash
npm run dev
```

### 5. API Endpoints

| Method | Endpoint    | Description       |
| ------ | :----------:| :----------------:|
| GET    | `/rooms`      | Get all rooms     |
| POST   | `/rooms`      | Add new rooms     |
| DELETE | `/rooms/:id`  | Delete room by ID |

Example POST `/rooms` body:
```json
{
  "name": "Luxury Suite",
  "type": "suite",
  "price": 1200000
}
```

## Frontend Setup

### Open index.html

Frontend is a static site → you can open directly in browser:
```bash
frontend/index.html
```

## Screenshot

![Screenshot](./screenshot/ss-1.png)
