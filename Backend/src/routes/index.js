import { Router } from "express";
import { usersRouter } from "./users.router.js";
import { directorRouter } from "./director.router.js";
import { majorRouter } from "./major.router.js";
import { roleRouter } from "./role.router.js";
import { studentRouter } from "./student.router.js";
import { subjectRouter } from "./subject.router.js";
import { subjectMajorsRouter } from "./subjectMajors.router.js";
import { taskRouter } from "./task.router.js";
import { teacherRouter } from "./teacher.router.js";
import { teacherSubjectRouter } from "./teacherSubject.router.js";
import { studentSubjectRouter } from "./studentSubject.router.js";
import { taskSubmissionRouter } from "./taskSubmission.router.js";
import { scheduleRouter } from "./schedule.router.js";
import { announcementRouter } from "./announcement.router.js";

function routerApi(app) {
    const router = Router();
    app.use('/api', router);

    router.use('/users', usersRouter);
    router.use('/users/auth', usersRouter)
    router.use('/directors', directorRouter);
    router.use('/majors', majorRouter);
    router.use('/roles', roleRouter);
    router.use('/students', studentRouter);
    router.use('/subjects', subjectRouter);
    router.use('/subject-majors', subjectMajorsRouter);
    router.use('/tasks', taskRouter);
    router.use('/teachers', teacherRouter);
    router.use('/teacher-subjects', teacherSubjectRouter);
    router.use('/student-subjects', studentSubjectRouter);
    router.use('/task-submissions', taskSubmissionRouter);
    router.use('/schedules', scheduleRouter);
    router.use('/announcements', announcementRouter);
}


export { routerApi };

