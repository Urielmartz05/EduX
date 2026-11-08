import { DataTypes, Model } from "sequelize";

class TeacherSubject extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'teacher_subjects',
            modelName: 'TeacherSubject',
            timestamps: true,
        };
    }

    static associate(models) {
        this.belongsTo(models.Subject, {
            as: 'subject',
            foreignKey: 'subjectId',
        });

        this.belongsTo(models.Teacher, {
            as: 'teacher',
            foreignKey: 'teacherId',
        });
    }
}

const teacherSubjectSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    teacherId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'teacher_id',
        references: {
            model: 'teachers',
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
};

export { TeacherSubject, teacherSubjectSchema };
