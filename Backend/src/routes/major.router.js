import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/major.controller.js';

const router = Router();

// Rutas base: /api/majors
router
    // Obtener todas las carreras (incluye: director, subjectMajors)
    .get('/', get)
    // Obtener una carrera por su ID (incluye: director, subjectMajors)
    .get('/:id', getById)
    // Crear una nueva carrera (majorName)
    .post('/', create)
    // Actualizar una carrera por su ID
    .put('/:id', update)
    // Eliminar una carrera por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as majorRouter };
