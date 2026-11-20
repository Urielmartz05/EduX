const API_URL = 'http://localhost:3000/api';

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

    const data = await response.json();

    if (response.status === 401 && endpoint !== '/users/auth') {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        if (window.location.pathname !== '/') {
            window.location.replace('/');
        }
    }

    if (!response.ok) {
        throw new Error(data.message || 'Request error');
    }

    return data;
}
