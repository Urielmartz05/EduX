import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class StudentService {
    constructor() {}

    async create(data) {
        const res = await models.Student.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Student.findAll({
            include: ['user', 'major', 'studentSubjects', 'taskSubmissions'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Student.findByPk(id, {
            include: ['user', 'major', 'studentSubjects', 'taskSubmissions'],
        });
        if (!res) {
            throw new Error('Student not found');
        }
        return res;
    }

    async update(id, data) {
        const student = await this.findOne(id);
        const res = await student.update(data);
        return res;
    }

    async destroy(id) {
        const student = await this.findOne(id);
        await student.destroy();
        return { id };
    }
}

export default StudentService;
