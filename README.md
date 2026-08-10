# Personal Task Manager

A simple task management application built using the MERN stack.

## Tech Stack

- React
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios

## Features

- Create tasks
- View all tasks
- Filter tasks by status
- Sort tasks by due date or priority
- Update task status
- Delete tasks
- Basic validation and error handling

## Project Structure

```text
Neeved/
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── App.jsx
│       └── main.jsx
│
├── NOTES.md
└── README.md
```

## Setup

### Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend`:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
```

Start the server:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:8000
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL shown by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get one task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

### Filtering

```text
GET /tasks?status=todo
GET /tasks?status=in_progress
GET /tasks?status=done
```

### Sorting

```text
GET /tasks?sortBy=dueDate
GET /tasks?sortBy=priority
```

## Notes

The answers to the assessment questions are provided in `NOTES.md`.
