import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class TeacherSubjectService {
    constructor() {}

    async create(data) {
        const res = await models.TeacherSubject.create(data);
        return this.findOne(res.id);
    }

    async findAll() {
        const res = await models.TeacherSubject.findAll({
            include: [
                { association: 'teacher', include: ['user'] },
                'subject',
            ],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.TeacherSubject.findByPk(id, {
            include: [
                { association: 'teacher', include: ['user'] },
                'subject',
            ],
        });
        if (!res) {
            throw new Error('TeacherSubject not found');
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

export default TeacherSubjectService;
