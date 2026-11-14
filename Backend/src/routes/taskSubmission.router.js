import { Router } from 'express';
import { create, get, getById, update, destroy } from '../controller/taskSubmission.controller.js';

const router = Router();

router
    .get('/', get)
    .get('/:id', getById)
    .post('/', create)
    .put('/:id', update)
    .delete('/:id', destroy);

export { router as taskSubmissionRouter };
