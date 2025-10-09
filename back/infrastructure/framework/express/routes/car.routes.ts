import { Router } from 'express';
import { AddCarController } from '../controllers/add-car.controller';

const router = Router();
const addCarController = new AddCarController();

// POST /api/cars
router.post('/', addCarController.handle);

export { router as carRoutes };
