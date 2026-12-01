import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class AttendanceService {
    constructor() {}

    async upsert(data) {
        const existing = await models.Attendance.findOne({
            where: {
                studentId: Number(data.studentId),
                subjectId: Number(data.subjectId),
                date: data.date,
            },
        });

        if (existing) {
            return existing.update({ status: data.status });
        }

        return models.Attendance.create({
            studentId: Number(data.studentId),
            subjectId: Number(data.subjectId),
            date: data.date,
            status: data.status || 'present',
        });
    }

    async findAll(query = {}) {
        const where = {};
        if (query.subjectId) where.subjectId = Number(query.subjectId);
        if (query.studentId) where.studentId = Number(query.studentId);
        if (query.date) where.date = query.date;

        return models.Attendance.findAll({
            where,
            include: ['student', 'subject'],
            order: [['date', 'DESC'], ['id', 'ASC']],
        });
    }

    async findOne(id) {
        const res = await models.Attendance.findByPk(id, {
            include: ['student', 'subject'],
        });
        if (!res) {
            throw new Error('Attendance record not found');
        }
        return res;
    }

    async update(id, data) {
        const record = await this.findOne(id);
        return record.update(data);
    }

    async destroy(id) {
        const record = await this.findOne(id);
        await record.destroy();
        return { id };
    }
}

export default AttendanceService;
