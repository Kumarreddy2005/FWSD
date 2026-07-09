# StudentFeedbackForm

A complete beginner-friendly MERN stack classroom demo that shows how a React frontend sends student feedback to a Node.js/Express backend and stores it in MongoDB Atlas.

## Project Structure

```text
StudentFeedbackForm
├── backend
│   ├── server.js
│   ├── .env
│   ├── package.json
│   └── models
│       └── Feedback.js
└── frontend
    ├── index.html
    ├── package.json
    └── src
        ├── main.jsx
        ├── App.js
        ├── FeedbackForm.js
        └── App.css
```

## Setup Instructions

1. Open the backend environment file:

   ```text
   backend/.env
   ```

2. Replace the placeholder with your MongoDB Atlas connection string:

   ```env
   MONGO_URI=your_mongodb_atlas_connection_string
   ```

3. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```

4. Install frontend dependencies:

   ```bash
   cd ../frontend
   npm install
   ```

## Run Commands

Start the backend:

```bash
cd backend
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

The frontend usually runs at:

```text
http://localhost:5173
```

## API Endpoint

```http
POST /feedback
```

Example request body:

```json
{
  "name": "Asha Kumar",
  "course": "Full Stack Web Development",
  "feedback": "The class was clear and useful."
}
```

Example success response:

```json
{
  "success": true,
  "message": "Feedback submitted successfully"
}
```

## Data Flow

```text
Student Feedback Form
↓
React Frontend
↓
Axios POST Request
↓
Express Backend
↓
MongoDB Atlas
↓
Success Response
↓
Message Displayed to User
```

## Classroom Demo Notes

- `frontend/src/FeedbackForm.js` uses React Hooks with `useState`.
- Axios sends the form data to `http://localhost:5000/feedback`.
- `backend/server.js` receives the request with Express.
- `backend/models/Feedback.js` defines the Mongoose schema.
- Mongoose saves each record into the MongoDB Atlas `Feedback` collection.
