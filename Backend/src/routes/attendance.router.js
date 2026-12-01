import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/attendance.controller.js';

const router = Router();

// Rutas base: /api/attendances
router
    .get('/', get)
    .get('/:id', getById)
    .post('/', create)
    .put('/:id', update)
    .delete('/:id', destroy);

export { router as attendanceRouter };
