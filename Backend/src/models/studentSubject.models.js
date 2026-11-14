import { DataTypes, Model } from "sequelize";

class StudentSubject extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'student_subjects',
            modelName: 'StudentSubject',
            timestamps: true,
        };
    }

    static associate(models) {
        this.belongsTo(models.Student, {
            as: 'student',
            foreignKey: 'studentId',
        });

        this.belongsTo(models.Subject, {
            as: 'subject',
            foreignKey: 'subjectId',
        });
    }
}

const studentSubjectSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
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
    period: {
        type: DataTypes.STRING(30),
        allowNull: true,
        defaultValue: 'Fall 2023',
        field: 'period',
    },
    partial1: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true,
        field: 'partial_1',
    },
    partial2: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true,
        field: 'partial_2',
    },
    partial3: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true,
        field: 'partial_3',
    },
    finalGrade: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true,
        field: 'final_grade',
    },
};

export { StudentSubject, studentSubjectSchema };
