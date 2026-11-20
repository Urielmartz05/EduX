import { apiFetch } from "./api";

export async function GetTeacherData(id) {

    const response = await apiFetch(`/teachers/${id}`, {
        method: 'GET'
    });

    return response;
}

export async function GetSubjects(subjectId = "") {

    const response = await apiFetch(`/subjects${subjectId ? `/${subjectId}` : ''}`, {
        method: 'GET'
    });

    return response;
}

export async function GetStudents() {

    const response = await apiFetch('/students', {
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

export async function GetTasks() {

    const response = await apiFetch('/tasks', {
        method: 'GET'
    });

    return response;
}

export async function CreateTask(body) {

    const response = await apiFetch('/tasks', {
        method: 'POST',
        body: JSON.stringify(body)
    });

    return response;
}

export async function CreateAnnouncement(body) {

    const response = await apiFetch('/announcements', {
        method: 'POST',
        body: JSON.stringify(body)
    });

    return response;
}

export async function GetTaskSubmissions() {

    const response = await apiFetch('/task-submissions', {
        method: 'GET'
    });

    return response;
}

export async function UpdateTaskSubmission(id, body) {

    const response = await apiFetch(`/task-submissions/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body)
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
