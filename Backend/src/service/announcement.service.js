import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class AnnouncementService {
    constructor() {}

    async create(data) {
        const res = await models.Announcement.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Announcement.findAll({
            include: ['subject'],
            order: [['createdAt', 'DESC']],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Announcement.findByPk(id, {
            include: ['subject'],
        });
        if (!res) {
            throw new Error('Announcement not found');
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

export default AnnouncementService;
