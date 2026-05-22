import express from 'express';
import {
  createApplication,
  getMyApplications,
  getApplicationById
} from '../controllers/application.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .post(protect, createApplication);

router.route('/my')
  .get(protect, getMyApplications);

router.route('/:id')
  .get(protect, getApplicationById);

export default router;
