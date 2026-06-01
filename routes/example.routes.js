// ============================================================
//  WHAT IS A ROUTE FILE?
//  Routes define the URL endpoints of your API.
//  Each route maps an HTTP method + URL to a controller.
//
//  FLOW:
//  HTTP Request → Route → Controller → Response
//
//  HTTP METHODS:
//  GET     → fetch / read data
//  POST    → create new data
//  PUT     → update existing data (full or partial)
//  DELETE  → delete data
//
//  ROUTE TYPES:
//  /examples          → affects the whole collection
//  /examples/:id      → affects one specific document
//
//  VALIDATION MIDDLEWARE:
//  Runs before the controller to check request data.
//  If validation fails → request is rejected immediately.
//  If validation passes → controller runs normally.
// ============================================================


import { Router } from 'express';
const router = Router();

import { body } from 'express-validator';

// import all controllers from the controller file
import {
    createExample,
    getAllExamples,
    getExampleById,
    updateExample,
    deleteExample
} from '../controllers/example.controller.js';


// ── VALIDATION RULES ─────────────────────────────────────────

// used for POST (create) — required fields enforced
const createRules = [
    body('name')
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 3, max: 100 }).withMessage('Name must be 3-100 characters'),

    body('status')
        .optional()
        .isIn(['active', 'inactive', 'pending']).withMessage('Invalid status value'),

    body('age')
        .optional()
        .isNumeric().withMessage('Age must be a number'),

    body('isVerified')
        .optional()
        .isBoolean().withMessage('isVerified must be true or false'),
];

// used for PUT (update) — all fields optional
const updateRules = [
    body('name')
        .optional()
        .isLength({ min: 3, max: 100 }).withMessage('Name must be 3-100 characters'),

    body('status')
        .optional()
        .isIn(['active', 'inactive', 'pending']).withMessage('Invalid status value'),

    body('age')
        .optional()
        .isNumeric().withMessage('Age must be a number'),

    body('isVerified')
        .optional()
        .isBoolean().withMessage('isVerified must be true or false'),
];


// ── ROUTES ───────────────────────────────────────────────────
//
//  Pattern:
//  router.METHOD('/path', [validationRules], controllerFunction);

router.post('/examples',     createRules,  createExample);
router.get('/examples',                   getAllExamples);
router.get('/examples/:id',               getExampleById);
router.put('/examples/:id',  updateRules,  updateExample);
router.delete('/examples/:id',            deleteExample);


export default router;


// ── QUICK REFERENCE: ADD A NEW ROUTE ─────────────────────────
//
//  1. Create a new controller file in /controllers
//  2. Create a new model file in /models  (if needed)
//  3. Import controller here
//  4. Add validation rules  (if needed)
//  5. Register the route below
//  6. Mount the route in server.js
//
// ─────────────────────────────────────────────────────────────