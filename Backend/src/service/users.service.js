import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;

class UsersService {
    constructor() {}

    async create(data) {
        const res = await models.Users.create(data);
        return res;
    }

    async auth(data){
        const res = await models.Users.findOne({
            where: {
                email: data.email,
                password: data.password,
            },
            include: ['role'],
        });
        return res;
    }

    async findAll() {
        const res = await models.Users.findAll({
            include: ['role'],
        });
        return res;
    }

    async findOne(id) {
        const res = await models.Users.findByPk(id, {
            include: ['role'],
        });
        if (!res) {
            throw new Error('User not found');
        }
        return res;
    }

    async update(id, data) {
        const user = await this.findOne(id);
        const res = await user.update(data);
        return res;
    }

    async destroy(id) {
        const user = await this.findOne(id);
        await user.destroy();
        return { id };
    }
}

export default UsersService;
