import express from 'express';
import { calculateEMI, calculateLease } from '../controllers/emi.js';

const router = express.Router();

router.post('/calculate', calculateEMI);
router.post('/lease-calculate', calculateLease);

export default router;
