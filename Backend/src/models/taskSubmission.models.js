import { DataTypes, Model } from "sequelize";

class TaskSubmission extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'task_submissions',
            modelName: 'TaskSubmission',
            timestamps: true,
        };
    }

    static associate(models) {
        this.belongsTo(models.Task, {
            as: 'task',
            foreignKey: 'taskId',
        });

        this.belongsTo(models.Student, {
            as: 'student',
            foreignKey: 'studentId',
        });
    }
}

const taskSubmissionSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    taskId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'task_id',
        references: {
            model: 'tasks',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
    studentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'student_id',
        references: {
            model: 'student',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
    status: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'status',
    },
    fileUrl: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: 'file_url',
    },
    submittedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'submitted_at',
    },
    grade: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
        field: 'grade',
    },
    feedback: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'feedback',
    },
};

export { TaskSubmission, taskSubmissionSchema };
