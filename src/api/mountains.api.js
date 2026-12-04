import api from "./api";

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
export async function create(mountain){
    const result = await api.post('/mountains', mountain)
    return result.data
}

export async function update(mountainId, mountain) {
    const result = await api.put('/mountain', mountain, {
        params: {id: `eq.${mountainId}`}
    })

    return result.data
}

export async function remove(mountainId) {
    const result = await api.delete('/mountains',{
        params: {id: `eq.${mountainId}`}
    })
    return result.data
}