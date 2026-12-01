import { apiFetch, API_URL } from "./api";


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
    const token = localStorage.getItem('token');
    const endpoint = submissionId
        ? `${API_URL}/task-submissions/${submissionId}`
        : `${API_URL}/task-submissions`;

    const response = await fetch(endpoint, {
        method: submissionId ? 'PUT' : 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Error uploading PDF');
    }

    return data;
}


export async function GetAttendances(query = "") {
    return apiFetch(`/attendances${query ? `?${query}` : ''}`, {
        method: 'GET',
    });
}
