import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/announcement.controller.js';

const router = Router();

// Rutas base: /api/announcements
router
    // Obtener todos los anuncios (incluye: subject)
    .get('/', get)
    // Obtener un anuncio por su ID (incluye: subject)
    .get('/:id', getById)
    // Crear un nuevo anuncio (subjectId, title, message)
    .post('/', create)
    // Actualizar un anuncio por su ID
    .put('/:id', update)
    // Eliminar un anuncio por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as announcementRouter };
