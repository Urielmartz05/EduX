import { apiFetch } from "./api";

export async function GetDirectorData(id) {

    const response = await apiFetch(`/directors/${id}`, {
        method: 'GET'
    });

    return response;
}

export async function GetMajors(id = "") {

    const response = await apiFetch(`/majors${id ? `/${id}` : ''}`, {
        method: 'GET'
    });

    return response;
}

export async function GetStudents(id = "") {

    const response = await apiFetch(`/students${id ? `/${id}` : ''}`, {
        method: 'GET'
    });

    return response;
}

export async function GetStudentData(id) {
    return GetStudents(id);
}

export async function GetTeachers(id = "") {

    const response = await apiFetch(`/teachers${id ? `/${id}` : ''}`, {
        method: 'GET'
    });

    return response;
}

export async function GetTeacherData(id) {
    return GetTeachers(id);
}

export async function GetSubjects(id = "") {

    const response = await apiFetch(`/subjects${id ? `/${id}` : ''}`, {
        method: 'GET'
    });

    return response;
}

export async function GetStudentSubjects() {

    const response = await apiFetch('/student-subjects', {
        method: 'GET'
    });

    return response;
}

export async function UpdateStudentSubject(id, body) {

    const response = await apiFetch(`/student-subjects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body)
    });

    return response;
}

export async function CreateStudentSubject(body) {

    const response = await apiFetch('/student-subjects', {
        method: 'POST',
        body: JSON.stringify(body)
    });

    return response;
}

export async function DeleteStudentSubject(id) {

    const response = await apiFetch(`/student-subjects/${id}`, {
        method: 'DELETE'
    });

    return response;
}

export async function GetTeacherSubjects() {

    const response = await apiFetch('/teacher-subjects', {
        method: 'GET'
    });

    return response;
}

export async function CreateTeacherSubject(body) {

    const response = await apiFetch('/teacher-subjects', {
        method: 'POST',
        body: JSON.stringify(body)
    });

    return response;
}

export async function GetTasks() {

    const response = await apiFetch('/tasks', {
        method: 'GET'
    });

    return response;
}

export async function GetTaskSubmissions() {

    const response = await apiFetch('/task-submissions', {
        method: 'GET'
    });

    return response;
}

export async function CreateSubject(body) {

    const response = await apiFetch('/subjects', {
        method: 'POST',
        body: JSON.stringify(body)
    });

    return response;
}

export async function UpdateSubject(id, body) {

    const response = await apiFetch(`/subjects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body)
    });

    return response;
}

export async function CreateSubjectMajor(body) {

    const response = await apiFetch('/subject-majors', {
        method: 'POST',
        body: JSON.stringify(body)
    });

    return response;
}

export async function UpdateSubjectMajor(id, body) {

    const response = await apiFetch(`/subject-majors/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body)
    });

    return response;
}

export async function CreateSchedule(body) {

    const response = await apiFetch('/schedules', {
        method: 'POST',
        body: JSON.stringify(body)
    });

    return response;
}

export async function DeleteSchedule(id) {

    const response = await apiFetch(`/schedules/${id}`, {
        method: 'DELETE'
    });

    return response;
}

export async function DeleteTeacherSubject(id) {

    const response = await apiFetch(`/teacher-subjects/${id}`, {
        method: 'DELETE'
    });

    return response;
}


export async function CreateThematicBlock(body) {

    const response = await apiFetch('/thematic-blocks', {
        method: 'POST',
        body: JSON.stringify(body)
    });

    return response;
}

export async function UpdateThematicBlock(id, body) {

    const response = await apiFetch(`/thematic-blocks/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body)
    });

    return response;
}

export async function DeleteThematicBlock(id) {

    const response = await apiFetch(`/thematic-blocks/${id}`, {
        method: 'DELETE'
    });

    return response;
}


export async function GetAttendances(query = "") {
    return apiFetch(`/attendances${query ? `?${query}` : ''}`, {
        method: 'GET',
    });
}
