import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/schedule.controller.js';

const router = Router();

// Rutas base: /api/schedules
router
    // Obtener todos los horarios (incluye: subject)
    .get('/', get)
    // Obtener un horario por su ID (incluye: subject)
    .get('/:id', getById)
    // Crear un nuevo horario (subjectId, dayOfWeek, startTime, finishTime)
    .post('/', create)
    // Actualizar un horario por su ID
    .put('/:id', update)
    // Eliminar un horario por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as scheduleRouter };
