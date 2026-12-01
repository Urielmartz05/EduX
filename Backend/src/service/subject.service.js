import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class SubjectService {
    constructor() {}

    async create(data) {
        const res = await models.Subject.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Subject.findAll({
            include: [
                'tasks',
                'subjectMajors',
                'studentSubjects',
                {
                    association: 'teacherSubjects',
                    include: [{ association: 'teacher', include: ['user'] }],
                },
                'schedules',
                'announcements',
                'thematicBlocks',
            ],
            order: [
                ['announcements', 'createdAt', 'DESC'],
                ['thematicBlocks', 'orderIndex', 'ASC'],
            ],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Subject.findByPk(id, {
            include: [
                'tasks',
                'subjectMajors',
                'studentSubjects',
                {
                    association: 'teacherSubjects',
                    include: [{ association: 'teacher', include: ['user'] }],
                },
                'schedules',
                'announcements',
                'thematicBlocks',
            ],
            order: [
                ['announcements', 'createdAt', 'DESC'],
                ['thematicBlocks', 'orderIndex', 'ASC'],
            ],
        });
        if (!res) {
            throw new Error('Subject not found');
        }
        return res;
    }

    async update(id, data) {
        const subject = await this.findOne(id);
        const res = await subject.update(data);
        return res;
    }

    async destroy(id) {
        const subject = await this.findOne(id);
        await subject.destroy();
        return { id };
    }
}

export default SubjectService;
