import api from "./api";

export async function getAll() {
    const response = await api.get('/favorites');
    return response.data;
}

export async function add(userId, mountainId) {
    const response = await api.post('/favorites', {
        user_id: userId,
        mountain_id: mountainId,
    });

    return response.data;
}

export async function isFavorite(userId, mountainId) {
    const response = await api.get('/favorites', {
        params: {
            user_id: `eq.${userId}`,
            mountain_id: `eq.${mountainId}`,
        },
    });

    return response.data.length > 0;
}

export async function remove(userId, mountainId) {
    const response = await api.delete('/favorites', {
        params: {
            user_id: `eq.${userId}`,
            mountain_id: `eq.${mountainId}`,
        },
    });

    return response.data;
}