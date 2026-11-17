import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/role.controller.js';

const router = Router();

// Rutas base: /api/roles
router
    // Obtener todos los roles (solo tabla role, sin relaciones)
    .get('/', get)
    // Obtener un rol por su ID (solo tabla role, sin relaciones)
    .get('/:id', getById)
    // Crear un nuevo rol (role)
    .post('/', create)
    // Actualizar un rol por su ID
    .put('/:id', update)
    // Eliminar un rol por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as roleRouter };
