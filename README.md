# MatchBase – Final Year Project

## Project Overview

MatchBase is a web-based football tournament management platform designed for local 5-a-side and 7-a-side competitions. It aims to simplify tournament organisation, team registration, fixture scheduling and match results.

## Technologies Used

- React and Vite – Frontend
- Node.js and Express – Backend
- MongoDB Atlas – Database
- CSS – Website styling
- JWT and bcrypt – User authentication
- GitHub – Version control and project management
- Figma – Website prototyping

## Current Prototype Features

- User registration, login and logout
- Tournament creation
- Tournament ownership and user permissions
- Admin dashboard
- Team registration and removal
- Duplicate team prevention
- Automatic fixture generation
- Pitch allocation and rest time management
- Match results and score editing
- Automatically updated league tables
- Football gallery and video showcase
- Animated branding logo

## Running the Prototype

### Backend

Open a terminal in the server folder and run:

```bash
npm install
node server.js
```

The backend runs on port 5000.

A configured `.env` file containing `MONGO_URI` and `JWT_SECRET` is required. This file is excluded from GitHub for security reasons.

### Frontend

Open a separate terminal in the client folder and run:

```bash
npm install
npm run dev
```

Open http://localhost:5174 in a web browser.

## Current Limitations

This is a working prototype rather than the final product. User accounts and tournament details are stored in MongoDB. Teams, fixtures and results are currently held in temporary application state.

Intelligent rescheduling, permanent storage of all tournament data, GenAI integration and the shop are planned for future development.

## GitHub Repository

https://github.com/G00428161/MatchBase---FYP

Development branch: `frontend`

## Project Team

- Zain Haider
- Conor Fleming

Atlantic Technological University, Galway

Computing and Digital Media – Year 4

Academic Year 2026/2027
