import express from 'express';
import { getCountries, getFuelTypes, getExchangeRate } from '../controllers/fuelController.js';

const router = express.Router();

// Public routes
router.get('/countries', getCountries);
router.get('/types', getFuelTypes);
router.get('/exchange', getExchangeRate);

export default router;