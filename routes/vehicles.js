import express from 'express';
import {
  getVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle
} from '../controllers/vehicle.js';
import { protect } from '../middleware/auth.js';
import { admin } from '../middleware/adminAuth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.route('/')
  .get(getVehicles)
  .post(protect, admin, upload.array('images', 5), createVehicle);

router.route('/:id')
  .get(getVehicleById)
  .put(protect, admin, updateVehicle)
  .delete(protect, admin, deleteVehicle);

export default router;
