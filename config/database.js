// ============================================================
//  DATABASE.JS — MongoDB Connection Setup
//
//  This file handles the connection to your MongoDB database.
//  It is called once in server.js when the app starts.
//
//  HOW IT WORKS:
//  - Reads the DATABASE_URL from your .env file
//  - Uses mongoose.connect() to establish the connection
//  - Logs success or error to the console
//
//  HOW TO USE:
//  import connectDB from './config/database.js';
//  connectDB();   ← call this in server.js
// ============================================================


import { connect } from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();


const connectDB = async () => {
    try {

        // connects to your MongoDB using the URL in .env
        await connect(process.env.DATABASE_URL);
        
        console.log('✅ Database connected successfully');

    } 
    catch (error) {

        // if connection fails, log the error
        console.log('❌ Database connection failed:', error.message);

        // exit the process if DB fails — app is useless without DB

        process.exit(1);        // actually stops the server ← better behavior
    }
}


export default connectDB;


// ── NOTES ────────────────────────────────────────────────────
//
//  process.exit(1) → stops the server if DB connection fails
//  This is intentional — no point running without a database.
//
//  Your DATABASE_URL looks like:
//  mongodb+srv://<user>:<password>@cluster.mongodb.net/<dbname>
//
//  Never hardcode this URL here — always use .env
// ─────────────────────────────────────────────────────────────