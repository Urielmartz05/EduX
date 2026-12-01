export const API_BASE_URL = (
    import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/$/, '');

export const API_URL = `${API_BASE_URL}/api`;

async function parseResponseSafe(response) {
    const text = await response.text();
    if (!text) return {};
    try {
        return JSON.parse(text);
    } catch {
        return { message: response.statusText || 'Unexpected server response' };
    }
}

function handleUnauthorized(endpoint) {
    if (endpoint === '/users/auth') return;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    if (window.location.pathname !== '/login') {
        window.location.replace('/login');
    }
}

export async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    });

    const data = await parseResponseSafe(response);

    if (response.status === 401) {
        handleUnauthorized(endpoint);
    }

    if (!response.ok) {
        throw new Error(data.message || 'Request error');
    }

    return data;
}

export async function apiMultipart(endpoint, method, formData) {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
    });

    const data = await parseResponseSafe(response);

    if (response.status === 401) {
        handleUnauthorized(endpoint);
    }

    if (!response.ok) {
        throw new Error(data.message || 'Request error');
    }

    return data;
}
