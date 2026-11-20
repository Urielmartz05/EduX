import ThematicBlockService from '../service/thematicBlock.service.js';

const service = new ThematicBlockService();

const create = async (req, res) => {
    try {
        const response = await service.create(req.body);
        res.status(201).json({ message: 'Thematic block created successfully', data: response });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const get = async (req, res) => {
    try {
        const response = await service.findAll();
        res.status(200).json({ message: 'Thematic blocks got successfully', data: response });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getById = async (req, res) => {
    try {
        const { id } = req.params;
        const response = await service.findOne(id);
        res.status(200).json({ message: 'Thematic block got successfully', data: response });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

const update = async (req, res) => {
    try {
        const { id } = req.params;
        const response = await service.update(id, req.body);
        res.status(200).json({ message: 'Thematic block updated successfully', data: response });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const destroy = async (req, res) => {
    try {
        const { id } = req.params;
        const response = await service.destroy(id);
        res.status(200).json({ message: 'Thematic block deleted successfully', data: response });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

export { create, get, getById, update, destroy };
