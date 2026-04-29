const API_BASE =
    import.meta.env.VITE_API_URL || 'https://innovatech-chile-backend.vercel.app';

async function postJson(path, body) {
    const response = await fetch(`${API_BASE}${path}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        return {
            error: true,
            message: errorBody?.message || 'Error en la solicitud.',
        };
    }
}

export async function loginUser(credentials) {
    return postJson('/api/auth/login', credentials);
}

export async function registerUser(credentials) {
    return postJson('/api/auth/register', credentials);
}