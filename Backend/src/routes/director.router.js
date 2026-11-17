import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/director.controller.js';

const router = Router();

// Rutas base: /api/directors
router
    // Obtener todos los directores (incluye: user, major)
    .get('/', get)
    // Obtener un director por su ID (incluye: user, major)
    .get('/:id', getById)
    // Crear un nuevo director (id de usuario, majorId)
    .post('/', create)
    // Actualizar un director por su ID
    .put('/:id', update)
    // Eliminar un director por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as directorRouter };
