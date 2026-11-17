import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/studentSubject.controller.js';

const router = Router();

// Rutas base: /api/student-subjects
router
    // Obtener todas las inscripciones y calificaciones (incluye: student, subject)
    .get('/', get)
    // Obtener una inscripción por su ID (incluye: student, subject)
    .get('/:id', getById)
    // Inscribir estudiante a materia (studentId, subjectId, period, partial1..3, finalGrade)
    .post('/', create)
    // Actualizar calificaciones o periodo de una inscripción por su ID
    .put('/:id', update)
    // Eliminar una inscripción por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as studentSubjectRouter };
