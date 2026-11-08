import { Role, roleSchema } from "./role.models.js";
import { Student, studentSchema } from "./student.models.js";
import { User, userSchema } from "./users.models.js";
import { Director, directorSchema } from "./director.models.js";
import { Major, majorSchema } from "./major.models.js";
import { Subject, subjectSchema } from "./subject.models.js";
import { SubjectMajor, subjectMajorSchema } from "./subjectMajors.models.js";
import { Task, taskSchema } from "./task.models.js";
import { Teacher, teacherSchema } from "./teacher.models.js";
import { TeacherSubject, teacherSubjectSchema } from "./teacherSubject.models.js";

function setupModels(sequelize) {
    // 1. Inicialización de modelos
    Role.init(roleSchema, Role.config(sequelize));
    Major.init(majorSchema, Major.config(sequelize));
    User.init(userSchema, User.config(sequelize));
    Student.init(studentSchema, Student.config(sequelize));
    Director.init(directorSchema, Director.config(sequelize));
    Teacher.init(teacherSchema, Teacher.config(sequelize));
    Subject.init(subjectSchema, Subject.config(sequelize));
    SubjectMajor.init(subjectMajorSchema, SubjectMajor.config(sequelize));
    TeacherSubject.init(teacherSubjectSchema, TeacherSubject.config(sequelize));
    Task.init(taskSchema, Task.config(sequelize));
    
    // 2. Asociaciones
    Role.associate(sequelize.models);
    Major.associate(sequelize.models);
    User.associate(sequelize.models);
    Student.associate(sequelize.models);
    Director.associate(sequelize.models);
    Teacher.associate(sequelize.models);
    Subject.associate(sequelize.models);
    SubjectMajor.associate(sequelize.models);
    TeacherSubject.associate(sequelize.models);
    Task.associate(sequelize.models);
}

export default setupModels;
