// ============================================================
//  WHAT IS A CONTROLLER?
//  A Controller contains the actual logic for each route.
//  It receives the request, talks to the Model, and sends
//  back a response.
//
//  FLOW:
//  Request → Route → Controller → Model → Response
//
//  req (request)  → data coming IN  (body, params, query)
//  res (response) → data going OUT  (status, json)
//
//  req.body        → data sent in request body (POST, PUT)
//  req.params.id   → from URL  e.g. /notes/:id
//  req.query       → from URL  e.g. /notes?category=work
// ============================================================


import Example from '../models/Example.model.js';
import { validationResult } from 'express-validator';


// ── CREATE ───────────────────────────────────────────────────

export const createExample = async (req, res) => {
    try {

        // check for validation errors from middleware
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                data: errors.array(),
                message: 'Validation Failed'
            });
        }

        const { name, status, age, isVerified } = req.body;

        const response = await Example.create({ name, status, age, isVerified });

        res.status(201).json({
            success: true,
            data: response,
            message: 'Created Successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            data: 'Internal Server Error',
            message: error.message
        });
    }
};


// ── GET ALL ──────────────────────────────────────────────────
// Supports optional filtering via query params
// e.g. GET /examples?status=active

export const getAllExamples = async (req, res) => {
    try {

        const { status, search } = req.query;

        // build query dynamically based on what's provided
        let query = {};
        if (status)  query.status = status;
        if (search)  query.name = { $regex: search, $options: 'i' };

        const examples = await Example.find(query).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: examples.length,
            data: examples,
            message: 'Fetched Successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            data: 'Internal Server Error',
            message: error.message
        });
    }
};


// ── GET ONE BY ID ────────────────────────────────────────────

export const getExampleById = async (req, res) => {
    try {

        const { id } = req.params;
        const example = await Example.findById(id);

        if (!example) {
            return res.status(404).json({
                success: false,
                data: null,
                message: 'Not Found'
            });
        }

        res.status(200).json({
            success: true,
            data: example,
            message: 'Fetched Successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            data: 'Internal Server Error',
            message: error.message
        });
    }
};


// ── UPDATE ───────────────────────────────────────────────────
// Only updates fields that are actually provided (partial update)

export const updateExample = async (req, res) => {
    try {

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                data: errors.array(),
                message: 'Validation Failed'
            });
        }

        const { id } = req.params;
        const { name, status, age, isVerified } = req.body;

        // build update object with only provided fields
        let updateData = { updatedAt: Date.now() };
        if (name      !== undefined)  updateData.name      = name;
        if (status    !== undefined)  updateData.status    = status;
        if (age       !== undefined)  updateData.age       = age;
        if (isVerified !== undefined) updateData.isVerified = isVerified;

        const updated = await Example.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                data: null,
                message: 'Not Found'
            });
        }

        res.status(200).json({
            success: true,
            data: updated,
            message: 'Updated Successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            data: 'Internal Server Error',
            message: error.message
        });
    }
};


// ── DELETE ───────────────────────────────────────────────────

export const deleteExample = async (req, res) => {
    try {

        const { id } = req.params;
        const deleted = await Example.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                data: null,
                message: 'Not Found'
            });
        }

        res.status(200).json({
            success: true,
            data: deleted,
            message: 'Deleted Successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            data: 'Internal Server Error',
            message: error.message
        });
    }
};


// ── QUICK REFERENCE: STATUS CODES ────────────────────────────
//
//  200 → OK           (GET, PUT success)
//  201 → Created      (POST success)
//  400 → Bad Request  (validation failed)
//  404 → Not Found    (id doesn't exist)
//  500 → Server Error (unexpected crash)
//
// ─────────────────────────────────────────────────────────────