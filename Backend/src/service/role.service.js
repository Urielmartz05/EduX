import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class RoleService {
    constructor() {}

    async create(data) {
        const res = await models.Role.create(data);
        return res;
    }

    async findAll() {
        const res = await models.Role.findAll();
        return res;
    }

    async findOne(id) {
        const res = await models.Role.findByPk(id);
        if (!res) {
            throw new Error('Role not found');
        }
        return res;
    }

    async update(id, data) {
        const role = await this.findOne(id);
        const res = await role.update(data);
        return res;
    }

    async destroy(id) {
        const role = await this.findOne(id);
        await role.destroy();
        return { id };
    }
}

export default RoleService;
