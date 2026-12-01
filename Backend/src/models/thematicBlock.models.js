import { DataTypes, Model } from "sequelize";

class ThematicBlock extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'thematic_blocks',
            modelName: 'ThematicBlock',
            timestamps: true,
        };
    }

    static associate(models) {
        this.belongsTo(models.Subject, {
            as: 'subject',
            foreignKey: 'subjectId',
        });

        this.hasMany(models.Task, {
            as: 'tasks',
            foreignKey: 'thematicBlockId',
        });
    }
}

const thematicBlockSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    subjectId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'subject_id',
        references: {
            model: 'subjects',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
    title: {
        type: DataTypes.STRING(120),
        allowNull: false,
        field: 'title',
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'description',
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'content',
    },
    orderIndex: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        field: 'order_index',
    },
};

export { ThematicBlock, thematicBlockSchema };
