import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/subjectMajors.controller.js';

const router = Router();

// Rutas base: /api/subject-majors
router
    // Obtener todas las relaciones materia-carrera (incluye: subject, major)
    .get('/', get)
    // Obtener una relación materia-carrera por su ID (incluye: subject, major)
    .get('/:id', getById)
    // Asociar una materia a una carrera (subjectId, majorId)
    .post('/', create)
    // Actualizar una relación materia-carrera por su ID
    .put('/:id', update)
    // Eliminar una relación materia-carrera por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as subjectMajorsRouter };
