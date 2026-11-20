import { Router } from 'express';
import { auth, logout, create, get, getById, update, destroy } from '../controller/users.controller.js';

const router = Router();

// Rutas base: /api/users
router
    // Obtener todos los usuarios (incluye: role)
    .get('/', get)
    // Obtener un usuario por su ID (incluye: role)
    .get('/:id', getById)
    // Crear (registrar) un nuevo usuario (email, password, firstName, lastName, roleId)
    .post('/', create)
    // Iniciar sesión con email y password (incluye: role; devuelve 401 si no coincide)
    .post('/auth', auth)
    // Cerrar sesión e invalidar el JWT
    .post('/logout', logout)
    // Actualizar un usuario por su ID
    .put('/:id', update)
    // Eliminar un usuario por su ID (devuelve { id })
    .delete('/:id', destroy);

export { router as usersRouter };
