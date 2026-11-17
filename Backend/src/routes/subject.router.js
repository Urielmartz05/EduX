import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/subject.controller.js';

const router = Router();

// Rutas base: /api/subjects
router
    // Obtener todas las materias (incluye: tasks, subjectMajors, teacherSubjects, schedules, announcements)
    .get('/', get)
    // Obtener una materia por su ID (incluye: tasks, subjectMajors, teacherSubjects, schedules, announcements)
    .get('/:id', getById)
    // Crear una nueva materia (subjectName, description, color)
    .post('/', create)
    // Actualizar una materia por su ID
    .put('/:id', update)
    // Eliminar una materia por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as subjectRouter };
