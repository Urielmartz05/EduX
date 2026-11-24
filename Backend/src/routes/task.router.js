import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/task.controller.js';
import { handlePdfUpload } from '../middlewares/uploadPdf.js';

const router = Router();

// Rutas base: /api/tasks
router
    // Obtener todas las tareas (incluye: subject)
    .get('/', get)
    // Obtener una tarea por su ID (incluye: subject)
    .get('/:id', getById)
    // Crear una nueva tarea (soporta archivo PDF opcional via multipart/form-data)
    .post('/', handlePdfUpload, create)
    // Actualizar una tarea por su ID
    .put('/:id', handlePdfUpload, update)
    // Eliminar una tarea por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as taskRouter };
