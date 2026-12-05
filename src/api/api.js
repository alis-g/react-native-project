import axios from "axios";

const baseURL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const apiKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

const base = axios.create({
    baseURL,
    headers: {
        apikey: apiKey,
        'Content-Type': 'application/json'
    }
})

const api = axios.create({
    ...base.defaults,
    baseURL: `${baseURL}/rest/v1`
})

export const auth = axios.create({
    ...base.defaults,
    baseURL: `${baseURL}/auth/v1`
})

export const storage = axios.create({
    ...base.defaults,
    baseURL: `${baseURL}/storage/v1/object`
})



export default api