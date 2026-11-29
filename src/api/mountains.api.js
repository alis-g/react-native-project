import api from "./api";

export async function getAll() {
    const response = await api.get('/mountains')
    return response.data
}