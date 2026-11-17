import { apiFetch } from "./api";


export async function GetStudentData(id) {

    const response = await apiFetch(`/students/${id}`, {
        method: 'GET'
    });

    return response;
}

export async function GetSubjects(subjectId = ""){

    const response = await apiFetch(`/subjects${subjectId ? `/${subjectId}` : ''}`, {
        method:'GET'
    });

    return response;
}

export async function GetTasks(){

    const response = await apiFetch('/tasks', {
        method:'GET'
    });

    return response;

}

export async function GetTaskSubmissions() {

    const response = await apiFetch('/task-submissions', {
        method: 'GET'
    });

    return response;

}