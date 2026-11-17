import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/teacher.controller.js';

const router = Router();

// Rutas base: /api/teachers
router
    // Obtener todos los profesores (incluye: user, teacherSubjects)
    .get('/', get)
    // Obtener un profesor por su ID (incluye: user, teacherSubjects)
    .get('/:id', getById)
    // Crear un nuevo profesor (id de usuario)
    .post('/', create)
    // Actualizar un profesor por su ID
    .put('/:id', update)
    // Eliminar un profesor por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as teacherRouter };
