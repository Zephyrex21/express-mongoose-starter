// ============================================================
//  WHAT IS A MODEL?
//  A Model is a blueprint for your data in MongoDB.
//  It defines the structure, rules, and types for a document.
//
//  FLOW:
//  Schema (rules) → Model (blueprint) → MongoDB (actual data)
//
//  HOW TO USE:
//  import Example from '../models/Example.model.js';
//  await Example.create({ ... });       ← create a document
//  await Example.find();                ← get all documents
//  await Example.findById(id);          ← get one document
//  await Example.findByIdAndUpdate(...) ← update a document
//  await Example.findByIdAndDelete(id)  ← delete a document
// ============================================================


import mongoose from 'mongoose';


// ── 1. DEFINE SCHEMA ─────────────────────────────────────────
// Schema defines the shape of your documents in MongoDB.
// Each field has a type and optional rules.

const exampleSchema = new mongoose.Schema({

    // ── STRING FIELD ──────────────────────────────────────────
    name: {
        type: String,
        required: true,              // field is mandatory
        trim: true,                  // removes extra spaces
        maxlength: 100,              // max character limit
        minlength: 3,                // min character limit
    },

    // ── STRING WITH ENUM ──────────────────────────────────────
    // enum restricts value to only the listed options
    status: {
        type: String,
        enum: ['active', 'inactive', 'pending'],
        default: 'active',           // used if not provided
    },

    // ── NUMBER FIELD ──────────────────────────────────────────
    age: {
        type: Number,
        min: 0,                      // minimum value
        max: 120,                    // maximum value
    },

    // ── BOOLEAN FIELD ─────────────────────────────────────────
    isVerified: {
        type: Boolean,
        default: false,
    },

    // ── DATE FIELD ────────────────────────────────────────────
    createdAt: {
        type: Date,
        default: Date.now,           // auto-set to current time
    },

    updatedAt: {
        type: Date,
        default: Date.now,
    },

});


// ── 2. CREATE MODEL ──────────────────────────────────────────
// Model name 'Example' → MongoDB collection becomes 'examples'
// Mongoose automatically lowercases and pluralizes it.

const Example = mongoose.model('Example', exampleSchema);


// ── 3. EXPORT ────────────────────────────────────────────────

export default Example;


// ── QUICK REFERENCE: SCHEMA TYPES ────────────────────────────
//
//  String   → text values
//  Number   → integers or decimals
//  Boolean  → true / false
//  Date     → date and time
//  Array    → list of values         e.g. tags: [String]
//  ObjectId → reference to another   e.g. mongoose.Schema.Types.ObjectId
//
// ─────────────────────────────────────────────────────────────