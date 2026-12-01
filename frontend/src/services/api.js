export const API_BASE_URL = (
    import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/$/, '');

export const API_URL = `${API_BASE_URL}/api`;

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
        if (window.location.pathname !== '/login') {
            window.location.replace('/login');
        }
    }

    if (!response.ok) {
        throw new Error(data.message || 'Request error');
    }

    return data;
}
