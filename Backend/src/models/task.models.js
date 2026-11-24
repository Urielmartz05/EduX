import { DataTypes, Model } from 'sequelize';

class Task extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'tasks',
            modelName: 'Task',
            timestamps: true,
        };
    }

    static associate(models) {
        this.belongsTo(models.Subject, {
            as: 'subject',
            foreignKey: 'subjectId',
        });

        this.belongsTo(models.ThematicBlock, {
            as: 'thematicBlock',
            foreignKey: 'thematicBlockId',
        });

        this.hasMany(models.TaskSubmission, {
            as: 'submissions',
            foreignKey: 'taskId',
        });
    }
}

const taskSchema = {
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
    taskName: {
        type: DataTypes.STRING(100),
        allowNull: false,
        field: 'task_name',
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false,
        field: 'description',
    },
    dueDate: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'due_date',
    },
    thematicBlockId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'thematic_block_id',
        references: {
            model: 'thematic_blocks',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
    },
    fileUrl: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: 'file_url',
    },
};

export { Task, taskSchema };
