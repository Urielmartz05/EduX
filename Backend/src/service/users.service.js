import bcrypt from 'bcryptjs';
import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;
const BCRYPT_PREFIX = /^\$2[aby]\$/;

class UsersService {
    constructor() {}

    async create(data) {
        const payload = { ...data };
        if (payload.password) {
            payload.password = await bcrypt.hash(payload.password, 10);
        }
        const res = await models.Users.create(payload);
        return res;
    }

    async auth(data) {
        const user = await models.Users.findOne({
            where: {
                email: data.email,
            },
            include: ['role'],
        });

        if (!user) {
            return null;
        }

        const isHashed = BCRYPT_PREFIX.test(user.password || '');
        const isMatch = isHashed
            ? await bcrypt.compare(data.password, user.password)
            : data.password === user.password;

        if (!isMatch) {
            return null;
        }

        if (!isHashed && data.password) {
            const hashedPassword = await bcrypt.hash(data.password, 10);
            await user.update({ password: hashedPassword });
        }

        return user;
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
        const payload = { ...data };
        if (payload.password) {
            payload.password = await bcrypt.hash(payload.password, 10);
        } else {
            delete payload.password;
        }
        const res = await user.update(payload);
        return res;
    }

    async destroy(id) {
        const user = await this.findOne(id);
        await user.destroy();
        return { id };
    }
}

export default UsersService;
