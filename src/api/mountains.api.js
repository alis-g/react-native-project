import api, { storage } from "./api";
import { File } from "expo-file-system";

export async function getAll() {
    const response = await api.get('/mountains')
    return response.data
}

export async function getOne(mountainId) {
    const result = await api.get('/mountains', {
        params: {id: `eq.${mountainId}` }
    })

    return result.data[0] ?? null
}

export async function create(mountain, userId, accessToken) {
    let imageUrl = mountain.image_url ?? null;

    if (imageUrl?.startsWith('file://')) {
        const file = new File(imageUrl);
        const fileName = `mountain-${Date.now()}.jpg`;

        imageUrl = await saveImage(
            file,
            fileName,
            userId,
            accessToken
        );
    }

    const mountainData = {
        ...mountain,
        user_id: userId,
        image_url: imageUrl,
    };

    const result = await api.post('/mountains', mountainData)
    return result.data
}

export async function update(mountainId, mountain, userId, accessToken) {
    let imageUrl = mountain.image_url ?? null;

    if (imageUrl?.startsWith('file://')) {
        const file = new File(imageUrl);
        const fileName = `mountain-${Date.now()}.jpg`;

        imageUrl = await saveImage(
            file,
            fileName,
            userId,
            accessToken
        );
    }

    const mountainData = {
        ...mountain,
        user_id: userId,
        image_url: imageUrl,
    };

    const result = await api.patch('/mountains', mountainData, {
        params: {
            id: `eq.${mountainId}`,
        },
        headers: {
            Authorization: `Bearer ${accessToken}`,
            Prefer: 'return=representation',
        },
    });

    return result.data;
}
export async function remove(mountainId, accessToken) {
    console.log('DELETE TOKEN:', accessToken);

    const result = await api.delete('/mountains', {
        params: {
            id: `eq.${mountainId}`,
        },
        headers: {
            Authorization: `Bearer ${accessToken}`,
            Prefer: 'return=representation',
        },
    });

    return result.data;
}
export const saveImage = async (file, fileName, userId, accessToken) => {
    const bytes = await file.arrayBuffer();

    const result = await storage.post(
        `/mountains-images/${userId}/${fileName}`,
        bytes,
        {
            headers: {
                'Content-Type': 'image/jpeg',
                Authorization: `Bearer ${accessToken}`,
            }
        }
    );

    console.log(result);

    const publicUrl =
        `${storage.defaults.baseURL}/public/mountains-images/${userId}/${fileName}`;

    return publicUrl;
}