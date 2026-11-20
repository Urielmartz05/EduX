import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class ThematicBlockService {
    constructor() {}

    async create(data) {
        const res = await models.ThematicBlock.create(data);
        return res;
    }

    async findAll() {
        const res = await models.ThematicBlock.findAll({
            include: ['subject'],
            order: [['orderIndex', 'ASC'], ['id', 'ASC']],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.ThematicBlock.findByPk(id, {
            include: ['subject'],
        });
        if (!res) {
            throw new Error('Thematic block not found');
        }
        return res;
    }

    async update(id, data) {
        const block = await this.findOne(id);
        const res = await block.update(data);
        return res;
    }

    async destroy(id) {
        const block = await this.findOne(id);
        await block.destroy();
        return { id };
    }
}

export default ThematicBlockService;
