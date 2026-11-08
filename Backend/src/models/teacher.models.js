import { DataTypes, Model } from "sequelize";

class Teacher extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'teachers',
            modelName: 'Teacher',
            timestamps: true,
        };
    }

    static associate(models) {
        // Relación 1 a 1 con Users (Teacher comparte la PK id del User)
        this.belongsTo(models.Users, {
            as: 'user',
            foreignKey: 'id',
        });

        // Relación 1 a N con TeacherSubject
        this.hasMany(models.TeacherSubject, {
            as: 'teacherSubjects',
            foreignKey: 'teacherId',
        });
    }
}

const teacherSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'users',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
};

export { Teacher, teacherSchema };
