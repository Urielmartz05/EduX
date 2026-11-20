import UsersService from '../service/users.service.js';
import { generateToken, revokeToken } from '../middlewares/authJwt.js';

const service = new UsersService();

const auth = async(req, res) => {

     try {
        if (!req.body.email || !req.body.password) {
            return res.status(400).json({ message: 'uncompleted data' });
        }

        const response = await service.auth(req.body);
        if (!response) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = generateToken(response);
        return res.status(200).json({ message: 'Login successful', data: response, token });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }

}

const logout = async (req, res) => {
    const authHeader = req.headers.authorization || '';
    const headerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    const token = headerToken || req.body?.token;

    if (token) {
        revokeToken(token);
    }

    return res.status(200).json({ message: 'Logged out successfully' });
};

const create = async (req, res) => {
    try {
        if (!req.body.email || !req.body.password || !req.body.firstName || !req.body.lastName || !req.body.roleId) {
            return res.status(400).json({ message: 'uncompleted data' });
        }

        const response = await service.create(req.body);
        return res.status(201).json({ message: 'User created successfully', data: response });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }
};

const get = async (req, res) => {
    try {
        const response = await service.findAll();
        return res.status(200).json({ message: 'Users got successfully', data: response });
    } catch (error) {
        return res.status(500).json({ message: error.message || error });
    }
};

const getById = async (req, res) => {
    try {
        const response = await service.findOne(req.params.id);
        return res.status(200).json({ message: 'User got successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

const update = async (req, res) => {
    try {
        const response = await service.update(req.params.id, req.body);
        return res.status(200).json({ message: 'User data updated successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

const destroy = async (req, res) => {
    try {
        const response = await service.destroy(req.params.id);
        return res.status(200).json({ message: 'User deleted successfully', data: response });
    } catch (error) {
        const statusCode = error.message?.includes('not found') ? 404 : 500;
        return res.status(statusCode).json({ message: error.message || error });
    }
};

export {
    auth,
    logout,
    create,
    get,
    getById,
    update,
    destroy
};
