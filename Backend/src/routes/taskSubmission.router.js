import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/taskSubmission.controller.js';
import { handlePdfUpload } from '../middlewares/uploadPdf.js';

const router = Router();

// Rutas base: /api/task-submissions
router
    // Obtener todas las entregas de tareas (incluye: task, student)
    .get('/', get)
    // Obtener una entrega de tarea por su ID (incluye: task, student)
    .get('/:id', getById)
    // Registrar una nueva entrega de tarea (soporta PDF via multipart/form-data)
    .post('/', handlePdfUpload, create)
    // Actualizar una entrega (estado, archivo PDF o calificación) por su ID
    .put('/:id', handlePdfUpload, update)
    // Eliminar una entrega de tarea por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as taskSubmissionRouter };
