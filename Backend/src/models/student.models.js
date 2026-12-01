import { DataTypes, Model } from "sequelize";

class Student extends Model {

    static config(sequelize) {
        return {
            sequelize,
            tableName:'student',
            modelName:'Student',
            timestamps: true
        }
    }

    static associate(models){
        this.belongsTo(models.Users, {
            as:'user',
            foreignKey:'id'
        });

        this.belongsTo(models.Major, {
            as: 'major',
            foreignKey: 'majorId',
        });

        this.hasMany(models.StudentSubject, {
            as: 'studentSubjects',
            foreignKey: 'studentId',
        });

        this.hasMany(models.TaskSubmission, {
            as: 'taskSubmissions',
            foreignKey: 'studentId',
        });

        this.hasMany(models.Attendance, {
            as: 'attendances',
            foreignKey: 'studentId',
        });
    }
}

const studentSchema = {

    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'users',
            key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
    majorId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'major_id',
        references: {
            model: 'majors',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
    },
    semester: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        field: 'semester',
    },

}

export {Student, studentSchema}