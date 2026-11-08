import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class DirectorService {
    constructor() {}

    async create(data) {
        const res = await models.Director.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Director.findAll({
            include: ['user', 'major'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Director.findByPk(id, {
            include: ['user', 'major'],
        });
        if (!res) {
            throw new Error('Director not found');
        }
        return res;
    }

    async update(id, data) {
        const director = await this.findOne(id);
        const res = await director.update(data);
        return res;
    }

    async destroy(id) {
        const director = await this.findOne(id);
        await director.destroy();
        return { id };
    }
}

export default DirectorService;
