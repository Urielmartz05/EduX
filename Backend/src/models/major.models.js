import { DataTypes, Model } from "sequelize";

class Major extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'majors',
            modelName: 'Major',
            timestamps: true,
        };
    }

    static associate(models) {
        this.hasOne(models.Director, {
            as: 'director',
            foreignKey: 'majorId',
        });

        this.hasMany(models.SubjectMajor, {
            as: 'subjectMajors',
            foreignKey: 'majorId',
        });

        this.hasMany(models.Student, {
            as: 'students',
            foreignKey: 'majorId',
        });
    }
}

const majorSchema = {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },

    majorName: {
        type: DataTypes.STRING(40),
        allowNull: false,
        unique: true,
        field: 'major_name',
    },
};

export { Major, majorSchema };
