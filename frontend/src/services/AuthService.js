import { apiFetch } from "./api";


export async function AuthService(email, password) {

    const response = await apiFetch('/users/auth', {
        method: 'POST',
        body: JSON.stringify({email, password})
    })

    return response;
}