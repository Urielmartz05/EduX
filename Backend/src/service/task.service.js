import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class TaskService {
    constructor() {}

    async create(data) {
        const res = await models.Task.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Task.findAll({
            include: ['subject'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Task.findByPk(id, {
            include: ['subject'],
        });
        if (!res) {
            throw new Error('Task not found');
        }
        return res;
    }

    async update(id, data) {
        const task = await this.findOne(id);
        const res = await task.update(data);
        return res;
    }

    async destroy(id) {
        const task = await this.findOne(id);
        await task.destroy();
        return { id };
    }
}

export default TaskService;
