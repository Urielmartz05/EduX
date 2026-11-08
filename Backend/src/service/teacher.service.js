import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class TeacherService {
    constructor() {}

    async create(data) {
        const res = await models.Teacher.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Teacher.findAll({
            include: ['user', 'teacherSubjects'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Teacher.findByPk(id, {
            include: ['user', 'teacherSubjects'],
        });
        if (!res) {
            throw new Error('Teacher not found');
        }
        return res;
    }

    async update(id, data) {
        const teacher = await this.findOne(id);
        const res = await teacher.update(data);
        return res;
    }

    async destroy(id) {
        const teacher = await this.findOne(id);
        await teacher.destroy();
        return { id };
    }
}

export default TeacherService;
