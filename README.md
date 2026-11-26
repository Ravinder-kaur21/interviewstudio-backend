# Interview Studio backend

Express API for generating interview questions and evaluating answers with Gemini. Requires Node.js 20 or later.

## Setup

1. Run `npm ci`.
2. Copy `.env.example` to `.env` and provide a Gemini API key. Keep `.env` private.
3. Run `npm start`. The API listens on port 3001 by default; set `PORT` to change it.

The API exposes `GET /api/status`, `GET /api/lab`, `POST /api/question`, and `POST /api/evaluate`. The frontend must route `/api` requests to this service. Its development proxy can target `http://localhost:3001`; production requires a suitable reverse proxy or frontend API configuration.

Run `npm run lab:run` to record real prompt experiment responses in the local, ignored `lab-results.json`. This makes Gemini API calls and can incur charges. Restarting is not required for the API to read the results.
