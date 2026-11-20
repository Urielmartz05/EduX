import { DataTypes, Model } from "sequelize";

class SubjectMajor extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'subject_majors',
            modelName: 'SubjectMajor',
            timestamps: true,
        };
    }

    static associate(models) {
        this.belongsTo(models.Subject, {
            as: 'subject',
            foreignKey: 'subjectId',
        });

        this.belongsTo(models.Major, {
            as: 'major',
            foreignKey: 'majorId',
        });
    }
}

const subjectMajorSchema = {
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
    majorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'major_id',
        references: {
            model: 'majors',
            key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
    },
    semester: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        field: 'semester',
    },
};

export { SubjectMajor, subjectMajorSchema };
