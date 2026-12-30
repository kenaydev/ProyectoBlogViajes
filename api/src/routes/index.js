import express from 'express';

import userRoutes from './userRoutes.js';
import entriesRoutes from './entryRoutes.js';
import errorController from '../controllers/errors/errorController.js';
const router = express.Router();

router.use(userRoutes);
router.use(entriesRoutes);

// Middleware de gestión de errores (para todas las rutas).
router.use(errorController);

export default router;
