import express from 'express';
import { checkAvailability, checkEligibility } from '../controllers/eligibility.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/availability/:id', checkAvailability);
router.post('/eligibility', protect, checkEligibility);

export default router;
