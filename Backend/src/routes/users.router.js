import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/users.controller.js';

const router = Router();

// Rutas base: /api/users
router
    // Obtener todos los usuarios (incluye: role)
    .get('/', get)
    // Obtener un usuario por su ID (incluye: role)
    .get('/:id', getById)
    // Crear (registrar) un nuevo usuario (email, password, firstName, lastName, roleId)
    .post('/', create)
    // Actualizar un usuario por su ID
    .put('/:id', update)
    // Eliminar un usuario por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as usersRouter };
