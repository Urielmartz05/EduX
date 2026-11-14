import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class StudentSubjectService {
    constructor() {}

    async create(data) {
        const res = await models.StudentSubject.create(data);
        return res;
    }

    async findAll() {
        const res = await models.StudentSubject.findAll({
            include: ['student', 'subject'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.StudentSubject.findByPk(id, {
            include: ['student', 'subject'],
        });
        if (!res) {
            throw new Error('StudentSubject not found');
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

export default StudentSubjectService;
