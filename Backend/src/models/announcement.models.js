import { DataTypes, Model } from "sequelize";

class Announcement extends Model {
    static config(sequelize) {
        return {
            sequelize,
            tableName: 'announcements',
            modelName: 'Announcement',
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

const announcementSchema = {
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
    title: {
        type: DataTypes.STRING(100),
        allowNull: false,
        field: 'title',
    },
    message: {
        type: DataTypes.TEXT,
        allowNull: false,
        field: 'message',
    },
};

export { Announcement, announcementSchema };
