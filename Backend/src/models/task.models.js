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
};

export { Task, taskSchema };
