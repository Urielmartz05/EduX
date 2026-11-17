import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/task.controller.js';
//multer
const router = Router();

// Rutas base: /api/tasks
router
    // Obtener todas las tareas (incluye: subject)
    .get('/', get)
    // Obtener una tarea por su ID (incluye: subject)
    .get('/:id', getById)
    // Crear una nueva tarea (subjectId, taskName, description, dueDate)
    .post('/', create)
    // Actualizar una tarea por su ID
    .put('/:id', update)
    // Eliminar una tarea por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as taskRouter };
