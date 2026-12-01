import bcrypt from 'bcryptjs';
import sequelize from '../../libs/sequelize.js';

const { models } = sequelize;
const BCRYPT_PREFIX = /^\$2[aby]\$/;

class UsersService {
    constructor() {}

    async create(data) {
        const payload = { ...data };
        const rawPassword = typeof payload.password === 'string' ? payload.password.trim() : '';
        if (rawPassword && !BCRYPT_PREFIX.test(rawPassword)) {
            payload.password = await bcrypt.hash(rawPassword, 10);
        } else if (!rawPassword) {
            delete payload.password;
        }
        const res = await models.Users.create(payload);
        return this.findOne(res.id);
    }

    async auth(data) {
        const user = await models.Users.scope('withPassword').findOne({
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
        const rawPassword = typeof payload.password === 'string' ? payload.password.trim() : '';
        if (rawPassword) {
            payload.password = BCRYPT_PREFIX.test(rawPassword)
                ? rawPassword
                : await bcrypt.hash(rawPassword, 10);
        } else {
            delete payload.password;
        }
        await user.update(payload);
        return this.findOne(id);
    }

    async destroy(id) {
        const user = await this.findOne(id);
        await user.destroy();
        return { id };
    }
}

export default UsersService;
