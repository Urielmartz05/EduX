import TaskSubmissionService from '../service/taskSubmission.service.js';

const service = new TaskSubmissionService();

const create = async (req, res) => {
    try {
        if (!req.body.taskId || !req.body.studentId) {
            return res.status(400).json({ message: 'uncompleted data' });
        }

        const taskId = Number(req.body.taskId);
        const studentId = Number(req.body.studentId);

        const allSubmissions = await service.findAll();
        const existing = allSubmissions.find(
            (sub) => sub.taskId === taskId && sub.studentId === studentId
        );
        if (existing && existing.grade !== null && existing.grade !== undefined) {
            return res.status(403).json({
                message: 'This assignment has already been graded and cannot be modified.',
            });
        }

        const payload = {
            ...req.body,
            taskId,
            studentId,
        };

        if (req.file) {
            payload.fileUrl = `/pdfs/${req.file.filename}`;
            payload.status = true;
            payload.submittedAt = new Date();
        }

        const response = existing
            ? await service.update(existing.id, payload)
            : await service.create(payload);
        return res.status(existing ? 200 : 201).json({
            message: existing
                ? 'TaskSubmission updated successfully'
                : 'TaskSubmission created successfully',
            data: response,
        });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }
};

const get = async (req, res) => {
    try {
        const response = await service.findAll();
        return res.status(200).json({ message: 'TaskSubmissions got successfully', data: response });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }
};

const getById = async (req, res) => {
    try {
        const response = await service.findOne(req.params.id);
        return res.status(200).json({ message: 'TaskSubmission got successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

const update = async (req, res) => {
    try {
        const payload = { ...req.body };

        if (req.file) {
            const existing = await service.findOne(req.params.id);
            if (existing.grade !== null && existing.grade !== undefined) {
                return res.status(403).json({
                    message: 'This assignment has already been graded and cannot be modified.',
                });
            }
            payload.fileUrl = `/pdfs/${req.file.filename}`;
            payload.status = true;
            payload.submittedAt = new Date();
        }

        const response = await service.update(req.params.id, payload);
        return res.status(200).json({ message: 'TaskSubmission data updated successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

const destroy = async (req, res) => {
    try {
        const response = await service.destroy(req.params.id);
        return res.status(200).json({ message: 'TaskSubmission deleted successfully', data: response });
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
