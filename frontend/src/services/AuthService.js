import { apiFetch } from "./api";

export async function AuthService(email, password) {
    const response = await apiFetch('/users/auth', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
    });

    return response;
}

export async function LogoutService(token) {
    const response = await apiFetch('/users/logout', {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: JSON.stringify({ token }),
    });

    return response;
}
