// ============================================================
//  SERVER.JS — Entry point of the application
//  This is the first file that runs when you start the server.
//  It sets up Express, connects to DB, and mounts all routes.
// ============================================================


// ── 1. IMPORTS ───────────────────────────────────────────────

import express from 'express';                      // Express framework
import dotenv from 'dotenv';                        // Loads .env variables
import connectDB from './config/database.js';       // DB connection


// ── 2. LOAD ENV VARIABLES ────────────────────────────────────

dotenv.config();
const PORT = process.env.PORT || 3000;


// ── 3. CREATE EXPRESS APP ────────────────────────────────────

const app = express();


// ── 4. MIDDLEWARES ───────────────────────────────────────────
// Middleware runs on every request before it hits your routes.

app.use(express.json());   // Parses incoming JSON request bodies
                           // Without this, req.body will be undefined


// ── 5. ROUTES ────────────────────────────────────────────────
// Import your route files and mount them here.
// Format: app.use('/api/v1', yourRouteFile);
//
// Example:
// import exampleRoutes from './routes/example.routes.js';
// app.use('/api/v1', exampleRoutes);

import exampleRoutes from './routes/example.routes.js';
app.use('/api/v1', exampleRoutes);


// ── 6. DEFAULT ROUTE ─────────────────────────────────────────

app.get('/', (req, res) => {
    res.send('API is running!');
});


// ── 7. START SERVER ──────────────────────────────────────────

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});


// ── 8. CONNECT TO DATABASE ───────────────────────────────────

connectDB();