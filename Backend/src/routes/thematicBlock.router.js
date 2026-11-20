import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/thematicBlock.controller.js';

const router = Router();

// Rutas base: /api/thematic-blocks
router
    .get('/', get)
    .get('/:id', getById)
    .post('/', create)
    .put('/:id', update)
    .delete('/:id', destroy);

export { router as thematicBlockRouter };
