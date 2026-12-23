# Ticket Manager

A simple full-stack Ticket Manager application that allows users to create, view, complete, and delete tasks.

The project demonstrates CRUD operations using a frontend built with HTML, CSS, and JavaScript, and a backend built with Node.js, Express.js, and MongoDB.

## Features

- **Create:** Add new tasks.
- **Read:** Fetch and display all saved tasks.
- **Update:** Mark tasks as completed or undo completion.
- **Delete:** Remove tasks.
- **Data Persistence:** Store tasks in MongoDB.
- **Validation:** Prevent empty task titles from being submitted.
- **Error Handling:** Handle invalid requests and server/database errors.

## Tech Stack

### Frontend
- HTML
- CSS
- JavaScript
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv

## Project Structure

```text
ticket-manager/
│
├── config/
│   └── dbConnection.js
│
├── controllers/
│   └── ticketController.js
│
├── middleware/
│   └── errorHandler.js
│
├── models/
│   └── ticketModel.js
│
├── routes/
│   └── ticketRoute.js
│
├── schemas/
│   └── ticketSchema.js
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
├── .env
├── .gitignore
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd ticket-manager
```

### 2. Install dependencies

```bash
npm install express mongoose cors dotenv
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own MongoDB URI.

**Important:** Do not upload your `.env` file or expose your database credentials on GitHub.

### 4. Start the backend server

```bash
node server.js
```

The server should connect to MongoDB and start running on port 3000.

### 5. Run the frontend

Open `index.html` using VS Code Live Server.

The frontend communicates with the backend through:

```text
http://localhost:3000/api/tickets
```

---

# API Documentation

**Base URL**

```text
http://localhost:3000/api/tickets
```

All API responses are in JSON format.

## 1. Get All Tickets

| Detail | Value |
|---|---|
| Method | GET |
| Endpoint | `/api/tickets` |
| Purpose | Fetch all tickets |

**Request:** No request body required.

**Success Response — 200 OK**

```json
{
  "tickets": [
    {
      "_id": "65a123456789abcdef123456",
      "title": "Learn MongoDB",
      "completed": false,
      "createdAt": "2026-12-23T08:00:00.000Z",
      "updatedAt": "2026-12-23T08:00:00.000Z"
    }
  ]
}
```

## 2. Create a Ticket

| Detail | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/tickets` |
| Purpose | Create a new ticket |

**Request Body**

```json
{
  "title": "Learn Express.js"
}
```

**Success Response — 201 Created**

```json
{
  "ticket": {
    "_id": "65a123456789abcdef123456",
    "title": "Learn Express.js",
    "completed": false
  }
}
```

**Error Response — 400 Bad Request**

```json
{
  "message": "Title is required"
}
```

## 3. Update a Ticket

| Detail | Value |
|---|---|
| Method | PATCH |
| Endpoint | `/api/tickets` |
| Purpose | Update the completion status of a ticket |

**Request Body**

```json
{
  "id": "65a123456789abcdef123456",
  "completed": true
}
```

Set `completed` to `false` to undo completion.

**Success Response — 200 OK**

```json
{
  "updatedTicket": {
    "_id": "65a123456789abcdef123456",
    "title": "Learn Express.js",
    "completed": true
  }
}
```

**Error Response — 404 Not Found**

```json
{
  "message": "Ticket not found"
}
```

## 4. Delete a Ticket

| Detail | Value |
|---|---|
| Method | DELETE |
| Endpoint | `/api/tickets` |
| Purpose | Delete a ticket using its ID |

**Request Body**

```json
{
  "id": "65a123456789abcdef123456"
}
```

**Success Response — 200 OK**

```json
{
  "deletedTicket": {
    "_id": "65a123456789abcdef123456",
    "title": "Learn Express.js",
    "completed": false
  }
}
```

**Error Response — 404 Not Found**

```json
{
  "message": "Ticket not found"
}
```

---

## Data Model

Each ticket is stored in MongoDB with the following fields:

| Field | Data Type | Description |
|---|---|---|
| `_id` | ObjectId | Automatically generated unique ID |
| `title` | String | Ticket title (required) |
| `completed` | Boolean | Completion status (default: false) |
| `createdAt` | Date | Date the ticket was created |
| `updatedAt` | Date | Date the ticket was last updated |

## Error Handling

The application handles common errors, including:

- Missing or invalid ticket information.
- Invalid MongoDB document IDs.
- Tickets that cannot be found.
- MongoDB validation errors.
- Unexpected server errors.

## Learning Outcomes

This project helped demonstrate:

- Building REST API endpoints using Express.js.
- Connecting a Node.js application to MongoDB.
- Using Mongoose schemas and models.
- Implementing CRUD operations.
- Sending HTTP requests using the Fetch API.
- Connecting frontend and backend applications.
- Handling asynchronous operations and errors.

---

**Author:** Mahfooz Muhammed