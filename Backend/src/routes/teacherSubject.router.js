import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/teacherSubject.controller.js';

const router = Router();

// Rutas base: /api/teacher-subjects
router
    // Obtener todas las asignaciones profesor-materia (incluye: teacher, subject)
    .get('/', get)
    // Obtener una asignación profesor-materia por su ID (incluye: teacher, subject)
    .get('/:id', getById)
    // Asignar un profesor a una materia (teacherId, subjectId)
    .post('/', create)
    // Actualizar una asignación profesor-materia por su ID
    .put('/:id', update)
    // Eliminar una asignación profesor-materia por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as teacherSubjectRouter };
