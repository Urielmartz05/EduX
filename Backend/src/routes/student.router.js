import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/student.controller.js';

const router = Router();

// Rutas base: /api/students
router
    // Obtener todos los estudiantes (incluye: user, major, studentSubjects, taskSubmissions)
    .get('/', get)
    // Obtener un estudiante por su ID (incluye: user, major, studentSubjects, taskSubmissions)
    .get('/:id', getById)
    // Crear un nuevo estudiante (id de usuario, majorId, semester)
    .post('/', create)
    // Actualizar un estudiante por su ID
    .put('/:id', update)
    // Eliminar un estudiante por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as studentRouter };
