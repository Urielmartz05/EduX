import { apiFetch, apiMultipart } from "./api";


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


export async function UploadTaskSubmission(formData, submissionId = null) {
    const endpoint = submissionId
        ? `/task-submissions/${submissionId}`
        : `/task-submissions`;

    return apiMultipart(endpoint, submissionId ? 'PUT' : 'POST', formData);
}

export async function DeleteTaskSubmission(id) {
    const response = await apiFetch(`/task-submissions/${id}`, {
        method: 'DELETE',
    });

    return response;
}


export async function GetAttendances(query = "") {
    return apiFetch(`/attendances${query ? `?${query}` : ''}`, {
        method: 'GET',
    });
}
