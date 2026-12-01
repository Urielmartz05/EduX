import TaskService from '../service/task.service.js';

const service = new TaskService();

const create = async (req, res) => {
    try {
        if (!req.body.subjectId || !req.body.taskName) {
            return res.status(400).json({ message: 'uncompleted data' });
        }

        const payload = {
            ...req.body,
            subjectId: Number(req.body.subjectId),
            description: req.body.description || '',
            thematicBlockId: req.body.thematicBlockId
                ? Number(req.body.thematicBlockId)
                : null,
        };

        if (req.file) {
            payload.fileUrl = `/pdfs/${req.file.filename}`;
        }

        const response = await service.create(payload);
        return res.status(201).json({ message: 'Task created successfully', data: response });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }
};

const get = async (req, res) => {
    try {
        const response = await service.findAll();
        return res.status(200).json({ message: 'Tasks got successfully', data: response });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }
};

const getById = async (req, res) => {
    try {
        const response = await service.findOne(req.params.id);
        return res.status(200).json({ message: 'Task got successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

const update = async (req, res) => {
    try {
        const payload = { ...req.body };
        if (payload.subjectId !== undefined) {
            payload.subjectId = Number(payload.subjectId);
        }
        if (payload.thematicBlockId !== undefined) {
            payload.thematicBlockId = payload.thematicBlockId
                ? Number(payload.thematicBlockId)
                : null;
        }
        if (payload.dueDate === '') {
            payload.dueDate = null;
        }
        if (req.file) {
            payload.fileUrl = `/pdfs/${req.file.filename}`;
        }
        const response = await service.update(req.params.id, payload);
        return res.status(200).json({ message: 'Task data updated successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

const destroy = async (req, res) => {
    try {
        const response = await service.destroy(req.params.id);
        return res.status(200).json({ message: 'Task deleted successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

export {
    create,
    get,
    getById,
    update,
    destroy
};
