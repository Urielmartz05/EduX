import { DataTypes, Model } from 'sequelize';

class User extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'users',
            modelName: 'Users',
            timestamps: true,
            defaultScope: {
                attributes: { exclude: ['password'] },
            },
            scopes: {
                withPassword: {
                    attributes: {},
                },
            },
        };
    }

    toJSON() {
        const values = { ...this.get() };
        delete values.password;
        return values;
    }

    static associate(models) {
        this.belongsTo(models.Role, {
            as: 'role',
            foreignKey: 'roleId',
        });

        this.hasOne(models.Student, {
            as: 'student',
            foreignKey: 'id',
        });
        
        this.hasOne(models.Director, {
            as: 'director',
            foreignKey: 'id',
        });

        this.hasOne(models.Teacher, {
            as: 'teacher',
            foreignKey: 'id',
        });
    }
}

const userSchema = {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    email: {
        type: DataTypes.STRING(120),
        allowNull: false,
        unique: true,
        field: 'email',
    },
    password: {
        type: DataTypes.STRING(100),
        allowNull: false,
        field: 'password',
    },
    firstName: {
        type: DataTypes.STRING(30),
        allowNull: false,
        field: 'first_name',
    },
    lastName: {
        type: DataTypes.STRING(40),
        allowNull: false,
        field: 'last_name',
    },
    roleId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'role_id',
        references: {
            model: 'role',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
    },
};

export { User, userSchema };
