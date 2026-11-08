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
        })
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

}

export {Student, studentSchema}