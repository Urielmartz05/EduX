import { apiFetch } from "./api";

/* =========================================================
   USERS & ROLES
   ========================================================= */
export async function GetUsers() {
    return apiFetch('/users', { method: 'GET' });
}

export async function GetUser(id) {
    return apiFetch(`/users/${id}`, { method: 'GET' });
}

export async function CreateUser(body) {
    return apiFetch('/users', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function UpdateUser(id, body) {
    return apiFetch(`/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
}

export async function DeleteUser(id) {
    return apiFetch(`/users/${id}`, { method: 'DELETE' });
}

export async function GetRoles() {
    return apiFetch('/roles', { method: 'GET' });
}

/* =========================================================
   ROLE PROFILES (STUDENTS, TEACHERS, DIRECTORS)
   ========================================================= */
export async function GetStudents() {
    return apiFetch('/students', { method: 'GET' });
}

export async function GetStudent(id) {
    return apiFetch(`/students/${id}`, { method: 'GET' });
}

export async function CreateStudent(body) {
    return apiFetch('/students', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function UpdateStudent(id, body) {
    return apiFetch(`/students/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
}

export async function DeleteStudent(id) {
    return apiFetch(`/students/${id}`, { method: 'DELETE' });
}

export async function GetTeachers() {
    return apiFetch('/teachers', { method: 'GET' });
}

export async function GetTeacher(id) {
    return apiFetch(`/teachers/${id}`, { method: 'GET' });
}

export async function CreateTeacher(body) {
    return apiFetch('/teachers', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function DeleteTeacher(id) {
    return apiFetch(`/teachers/${id}`, { method: 'DELETE' });
}

export async function GetDirectors() {
    return apiFetch('/directors', { method: 'GET' });
}

export async function GetDirector(id) {
    return apiFetch(`/directors/${id}`, { method: 'GET' });
}

export async function CreateDirector(body) {
    return apiFetch('/directors', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function UpdateDirector(id, body) {
    return apiFetch(`/directors/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
}

export async function DeleteDirector(id) {
    return apiFetch(`/directors/${id}`, { method: 'DELETE' });
}

/* =========================================================
   MAJORS & SUBJECT-MAJORS
   ========================================================= */
export async function GetMajors() {
    return apiFetch('/majors', { method: 'GET' });
}

export async function GetMajor(id) {
    return apiFetch(`/majors/${id}`, { method: 'GET' });
}

export async function CreateMajor(body) {
    return apiFetch('/majors', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function UpdateMajor(id, body) {
    return apiFetch(`/majors/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
}

export async function DeleteMajor(id) {
    return apiFetch(`/majors/${id}`, { method: 'DELETE' });
}

export async function GetSubjectMajors() {
    return apiFetch('/subject-majors', { method: 'GET' });
}

export async function CreateSubjectMajor(body) {
    return apiFetch('/subject-majors', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function UpdateSubjectMajor(id, body) {
    return apiFetch(`/subject-majors/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
}

export async function DeleteSubjectMajor(id) {
    return apiFetch(`/subject-majors/${id}`, { method: 'DELETE' });
}

/* =========================================================
   SUBJECTS, ENROLLMENTS, BLOCKS & SCHEDULES
   ========================================================= */
export async function GetSubjects(id = "") {
    return apiFetch(`/subjects${id ? `/${id}` : ''}`, { method: 'GET' });
}

export async function CreateSubject(body) {
    return apiFetch('/subjects', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function UpdateSubject(id, body) {
    return apiFetch(`/subjects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
}

export async function DeleteSubject(id) {
    return apiFetch(`/subjects/${id}`, { method: 'DELETE' });
}

export async function GetSchedules() {
    return apiFetch('/schedules', { method: 'GET' });
}

export async function CreateSchedule(body) {
    return apiFetch('/schedules', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function UpdateSchedule(id, body) {
    return apiFetch(`/schedules/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
}

export async function DeleteSchedule(id) {
    return apiFetch(`/schedules/${id}`, { method: 'DELETE' });
}

export async function GetStudentSubjects() {
    return apiFetch('/student-subjects', { method: 'GET' });
}

export async function GetTaskSubmissions() {
    return apiFetch('/task-submissions', { method: 'GET' });
}

export async function CreateStudentSubject(body) {
    return apiFetch('/student-subjects', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function DeleteStudentSubject(id) {
    return apiFetch(`/student-subjects/${id}`, { method: 'DELETE' });
}

export async function GetTeacherSubjects() {
    return apiFetch('/teacher-subjects', { method: 'GET' });
}

export async function CreateTeacherSubject(body) {
    return apiFetch('/teacher-subjects', {
        method: 'POST',
        body: JSON.stringify(body),
    });
}

export async function DeleteTeacherSubject(id) {
    return apiFetch(`/teacher-subjects/${id}`, { method: 'DELETE' });
}

export async function CreateThematicBlock(body) {
    const res = await apiFetch('/thematic-blocks', {
        method: 'POST',
        body: JSON.stringify(body),
    });
    return { data: res.data ?? res };
}

export async function UpdateThematicBlock(id, body) {
    const res = await apiFetch(`/thematic-blocks/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
    });
    return { data: res.data ?? res };
}

export async function DeleteThematicBlock(id) {
    return apiFetch(`/thematic-blocks/${id}`, { method: 'DELETE' });
}
