import express from 'express';
import {
  getAllApplications,
  updateApplicationStatus,
  getAdminStats,
  getAllUsers
} from '../controllers/admin.js';
import { protect } from '../middleware/auth.js';
import { admin } from '../middleware/adminAuth.js';
import { getApplicationById } from '../controllers/application.js';

const router = express.Router();

router.use(protect, admin);

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.get('/applications', getAllApplications);
router.get('/applications/:id', getApplicationById); // Reuse existing controller
router.patch('/applications/:id/status', updateApplicationStatus);

export default router;
