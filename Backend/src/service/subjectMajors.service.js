import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class SubjectMajorService {
    constructor() {}

    async create(data) {
        const res = await models.SubjectMajor.create(data);
        return res;
    }

    async findAll() {
        const res = await models.SubjectMajor.findAll({
            include: ['subject', 'major'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.SubjectMajor.findByPk(id, {
            include: ['subject', 'major'],
        });
        if (!res) {
            throw new Error('SubjectMajor not found');
        }
        return res;
    }

    async update(id, data) {
        const item = await this.findOne(id);
        const res = await item.update(data);
        return res;
    }

    async destroy(id) {
        const item = await this.findOne(id);
        await item.destroy();
        return { id };
    }
}

export default SubjectMajorService;
