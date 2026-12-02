# HabitFlow – Full-Stack Habit & Daily Goal Tracker

HabitFlow is a full-stack web application designed to help users build better habits, track daily goals, maintain streaks, and monitor personal progress.

## Features

- User Registration and Login
- Secure JWT Authentication
- Personal Habit Dashboard
- Create, Edit and Delete Habits
- Daily Habit Check-ins
- Current and Best Streak Tracking
- Weekly Progress Chart
- Monthly Habit Calendar
- Achievement Badges
- User-wise Habit Data
- Profile and Password Management
- Daily Reminder Notifications

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Lucide React
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)

## Project Structure

```text
habit-goal-tracker/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd habit-goal-tracker
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/habit_tracker
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Database

HabitFlow uses MongoDB to store user accounts and habit records.

Each habit is associated with its respective user so that users can manage their own personal habit data.

## Application Workflow

1. Register a new account.
2. Log in using your credentials.
3. Create daily habits.
4. Mark habits as completed.
5. Monitor daily and weekly progress.
6. Track streaks and achievements.
7. Manage your profile and reminders.

## Future Improvements

- Push notification support
- Advanced analytics
- Habit sharing
- More progress reports

## Author

**Vanshika Khandelwal**

Full Stack Development Project

---

**HabitFlow – Small Habits. Big Changes.**