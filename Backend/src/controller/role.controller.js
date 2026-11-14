import RoleService from '../service/role.service.js';

const service = new RoleService();

const create = async (req, res) => {
    try {
        if (!req.body.role) {
            return res.status(400).json({ message: 'uncompleted data' });
        }

        const response = await service.create(req.body);
        return res.status(201).json({ message: 'Role created successfully', data: response });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }
};

const get = async (req, res) => {
    try {
        const response = await service.findAll();
        return res.status(200).json({ message: 'Roles got successfully', data: response });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }
};

const getById = async (req, res) => {
    try {
        const response = await service.findOne(req.params.id);
        return res.status(200).json({ message: 'Role got successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

const update = async (req, res) => {
    try {
        const response = await service.update(req.params.id, req.body);
        return res.status(200).json({ message: 'Role data updated successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

const destroy = async (req, res) => {
    try {
        const response = await service.destroy(req.params.id);
        return res.status(200).json({ message: 'Role deleted successfully', data: response });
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
