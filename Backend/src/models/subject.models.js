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

        this.hasMany(models.StudentSubject, {
            as: 'studentSubjects',
            foreignKey: 'subjectId',
        });

        this.hasMany(models.Schedule, {
            as: 'schedules',
            foreignKey: 'subjectId',
        });

        this.hasMany(models.Announcement, {
            as: 'announcements',
            foreignKey: 'subjectId',
        });

        this.hasMany(models.ThematicBlock, {
            as: 'thematicBlocks',
            foreignKey: 'subjectId',
        });

        this.hasMany(models.Attendance, {
            as: 'attendances',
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
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'description',
    },
    color: {
        type: DataTypes.STRING(20),
        allowNull: true,
        defaultValue: '#3357FF',
        field: 'color',
    },
};

export { Subject, subjectSchema };
