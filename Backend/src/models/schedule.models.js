import { DataTypes, Model } from "sequelize";

class Schedule extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'schedules',
            modelName: 'Schedule',
            timestamps: true,
        };
    }

    static associate(models) {
        this.belongsTo(models.Subject, {
            as: 'subject',
            foreignKey: 'subjectId',
        });
    }
}

const scheduleSchema = {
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
    dayOfWeek: {
        type: DataTypes.STRING(15),
        allowNull: false,
        field: 'day_of_week',
    },
    startTime: {
        type: DataTypes.STRING(15),
        allowNull: false,
        field: 'start_time',
    },
    finishTime: {
        type: DataTypes.STRING(15),
        allowNull: false,
        field: 'finish_time',
    },
};

export { Schedule, scheduleSchema };
