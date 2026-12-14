# Task Management API

A RESTful Task Management API built using **Node.js, Express.js, and MongoDB**. This project allows users to create, retrieve, update, delete, search, filter, sort, and paginate tasks.

## Features

- Create new tasks
- Retrieve all tasks
- Retrieve individual tasks by ID
- Update existing tasks
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks
- Pagination support
- MongoDB database integration

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- dotenv
- Postman

## Project Structure

```text
task-manager-api/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/itsjayasree7/task-manager-api.git
```

### 2. Navigate to the project

```bash
cd task-manager-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own connection string.

### 5. Start the server

```bash
node server.js
```

Server runs at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Task Example

```json
{
  "title": "Learn Node.js",
  "description": "Build a Task Management API",
  "status": "pending",
  "priority": "high"
}
```

## Search, Filter, Sort and Pagination

### Filter by status

```http
GET /api/tasks?status=pending
```

### Filter by priority

```http
GET /api/tasks?priority=high
```

### Search tasks

```http
GET /api/tasks?search=node
```

### Sort tasks

```http
GET /api/tasks?sort=-createdAt
```

### Pagination

```http
GET /api
