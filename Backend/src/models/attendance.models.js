import { DataTypes, Model } from "sequelize";

class Attendance extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'attendances',
            modelName: 'Attendance',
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

const attendanceSchema = {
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
    date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: 'date',
    },
    status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        defaultValue: 'present',
        field: 'status',
    },
};

export { Attendance, attendanceSchema };
