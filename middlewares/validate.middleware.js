// ============================================================
//  WHAT IS MIDDLEWARE?
//  Middleware is a function that runs BETWEEN the request
//  and the controller. It can check, modify, or reject
//  a request before it reaches your logic.
//
//  FLOW:
//  Request → Middleware → Controller → Response
//                ↓ (if check fails)
//              Reject with error response
//
//  HOW TO USE:
//  import validate from '../middlewares/validate.middleware.js';
//  router.post('/route', validationRules, validate, controller);
//
//  WHY USE THIS?
//  Instead of writing validationResult(req) in every controller,
//  use this middleware once and keep controllers clean.
// ============================================================


import { validationResult } from 'express-validator';


const validate = (req, res, next) => {

    // collect all validation errors from express-validator rules
    const errors = validationResult(req);

    // if there are errors → reject the request immediately
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            data: errors.array(),
            message: 'Validation Failed'
        });
    }

    // no errors → move on to the controller
    next();  // ← this is what passes control to the next function
};


export default validate;


// ── QUICK REFERENCE: next() ───────────────────────────────────
//
//  Every middleware receives 3 arguments: (req, res, next)
//  next() → moves to the next middleware or controller
//  If you forget next() → request will hang forever
//
//  Use this middleware in routes like:
//  router.post('/notes', noteRules, validate, createNote);
//                                   ↑
//                          runs between rules & controller
//
// ─────────────────────────────────────────────────────────────