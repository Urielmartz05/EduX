import { DataTypes, Model } from 'sequelize';
import { User } from './users.models.js';

class Role extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'role',
            modelName: 'Role',
            timestamps: true,
        };
    }

    static associate(models) {
        this.hasMany(models.Users, {
            as: 'users',
            foreignKey: 'roleId'
        })
    }
}

const roleSchema = {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    role: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
        field: 'role',
    },
};

export { Role, roleSchema };
