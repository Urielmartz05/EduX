import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class ScheduleService {
    constructor() {}

    async create(data) {
        const res = await models.Schedule.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Schedule.findAll({
            include: ['subject'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Schedule.findByPk(id, {
            include: ['subject'],
        });
        if (!res) {
            throw new Error('Schedule not found');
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

export default ScheduleService;
