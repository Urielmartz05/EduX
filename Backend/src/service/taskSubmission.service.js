import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class TaskSubmissionService {
    constructor() {}

    async create(data) {
        const res = await models.TaskSubmission.create(data);
        return res;
    }

    async findAll() {
        const res = await models.TaskSubmission.findAll({
            include: ['task', 'student'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.TaskSubmission.findByPk(id, {
            include: ['task', 'student'],
        });
        if (!res) {
            throw new Error('TaskSubmission not found');
        }
        return res;
    }

    async update(id, data) {
        const record = await this.findOne(id);
        const res = await record.update(data);
        return res;
    }

    async destroy(id) {
        const record = await this.findOne(id);
        await record.destroy();
        return { id };
    }
}

export default TaskSubmissionService;
