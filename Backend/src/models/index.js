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
import { StudentSubject, studentSubjectSchema } from "./studentSubject.models.js";
import { TaskSubmission, taskSubmissionSchema } from "./taskSubmission.models.js";
import { Schedule, scheduleSchema } from "./schedule.models.js";
import { Announcement, announcementSchema } from "./announcement.models.js";
import { ThematicBlock, thematicBlockSchema } from "./thematicBlock.models.js";
import { Attendance, attendanceSchema } from "./attendance.models.js";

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
    StudentSubject.init(studentSubjectSchema, StudentSubject.config(sequelize));
    Task.init(taskSchema, Task.config(sequelize));
    TaskSubmission.init(taskSubmissionSchema, TaskSubmission.config(sequelize));
    Schedule.init(scheduleSchema, Schedule.config(sequelize));
    Announcement.init(announcementSchema, Announcement.config(sequelize));
    ThematicBlock.init(thematicBlockSchema, ThematicBlock.config(sequelize));
    Attendance.init(attendanceSchema, Attendance.config(sequelize));
    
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
    StudentSubject.associate(sequelize.models);
    Task.associate(sequelize.models);
    TaskSubmission.associate(sequelize.models);
    Schedule.associate(sequelize.models);
    Announcement.associate(sequelize.models);
    ThematicBlock.associate(sequelize.models);
    Attendance.associate(sequelize.models);
}

export default setupModels;
