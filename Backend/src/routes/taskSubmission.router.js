import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/taskSubmission.controller.js';

const router = Router();

// Rutas base: /api/task-submissions
router
    // Obtener todas las entregas de tareas (incluye: task, student)
    .get('/', get)
    // Obtener una entrega de tarea por su ID (incluye: task, student)
    .get('/:id', getById)
    // Registrar una nueva entrega de tarea (taskId, studentId, status, fileUrl, submittedAt, grade)
    .post('/', create)
    // Actualizar una entrega (estado, archivo o calificación) por su ID
    .put('/:id', update)
    // Eliminar una entrega de tarea por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as taskSubmissionRouter };
