import { DataTypes, Model } from "sequelize";

class Director extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'director',
            modelName: 'Director',
            timestamps: true,
        };
    }

    static associate(models) {
        this.belongsTo(models.Users, {
            as: 'user',
            foreignKey: 'id',
        });

        this.belongsTo(models.Major, {
            as: 'major',
            foreignKey: 'majorId',
        });
    }
}

const directorSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'users',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },

    majorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'major_id',
        references: {
            model: 'majors',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
    },
};

export { Director, directorSchema };
