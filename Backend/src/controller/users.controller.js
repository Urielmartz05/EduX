import UsersService from '../service/users.service.js';

const service = new UsersService();

const create = async (req, res) => {
    try {
        if (!req.body.email || !req.body.password || !req.body.firstName || !req.body.lastName) {
            return res.status(400).json({ message: 'uncompleted data' });
        }

        const response = await service.create(req.body);
        return res.status(201).json({ message: 'User created successfully', data: response });
    } catch (error) {
        return res.status(501).json({ message: error.message || error });
    }
};

const get = async (req, res) => {
    try {
        const response = await service.findAll();
        return res.status(201).json({ message: 'Users got successfully', data: response });
    } catch (error) {
        return res.status(501).json({ message: error.message || error });
    }
};

const getById = async (req, res) => {
    try {
        const response = await service.findOne(req.params.id);
        return res.status(201).json({ message: 'User got successfully', data: response });
    } catch (error) {
        return res.status(501).json({ message: error.message || error });
    }
};

const update = async (req, res) => {
    try {
        const response = await service.update(req.params.id, req.body);
        return res.status(201).json({ message: 'User data updated successfully', data: response });
    } catch (error) {
        return res.status(501).json({ message: error.message || error });
    }
};

const destroy = async (req, res) => {
    try {
        const response = await service.destroy(req.params.id);
        return res.status(201).json({ message: 'User deleted successfully', data: response });
    } catch (error) {
        return res.status(501).json({ message: error.message || error });
    }
};

export {
    create,
    get,
    getById,
    update,
    destroy
};
