import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class MajorService {
    constructor() {}

    async create(data) {
        const res = await models.Major.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Major.findAll({
            include: ['director', 'subjectMajors'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Major.findByPk(id, {
            include: ['director', 'subjectMajors'],
        });
        if (!res) {
            throw new Error('Major not found');
        }
        return res;
    }

    async update(id, data) {
        const major = await this.findOne(id);
        const res = await major.update(data);
        return res;
    }

    async destroy(id) {
        const major = await this.findOne(id);
        await major.destroy();
        return { id };
    }
}

export default MajorService;
