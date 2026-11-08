import { DataTypes, Model } from "sequelize";

class Subject extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'subjects',
            modelName: 'Subject',
            timestamps: true,
        };
    }

    static associate(models) {
        this.hasMany(models.SubjectMajor, {
            as: 'subjectMajors',
            foreignKey: 'subjectId',
        });

        this.hasMany(models.Task, {
            as: 'tasks',
            foreignKey: 'subjectId',
        });

        this.hasMany(models.TeacherSubject, {
            as: 'teacherSubjects',
            foreignKey: 'subjectId',
        });
    }
}

const subjectSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    subjectName: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
        field: 'subject_name',
    },
};

export { Subject, subjectSchema };
