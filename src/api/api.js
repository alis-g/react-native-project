import axios from "axios";
import * as SecureStore from "expo-secure-store";

const baseURL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const apiKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

const base = axios.create({
    baseURL,
    headers: {
        apikey: apiKey,
        "Content-Type": "application/json",
    },
});

const api = axios.create({
    ...base.defaults,
    baseURL: `${baseURL}/rest/v1`,
});

export const auth = axios.create({
    ...base.defaults,
    baseURL: `${baseURL}/auth/v1`,
});

export const storage = axios.create({
    ...base.defaults,
    baseURL: `${baseURL}/storage/v1/object`,
});



async function getStoredAuth() {
    try {
        const storedAuth = await SecureStore.getItemAsync("auth");

        if (!storedAuth) {
            return null;
        }

        return JSON.parse(storedAuth);
    } catch (error) {
        console.log("Failed to read auth:", error);
        return null;
    }
}


async function saveStoredAuth(newAuth) {
    try {
        await SecureStore.setItemAsync(
            "auth",
            JSON.stringify(newAuth)
        );
    } catch (error) {
        console.log("Failed to save auth:", error);
    }
}

async function clearStoredAuth() {
    try {
        await SecureStore.deleteItemAsync("auth");
    } catch (error) {
        console.log("Failed to clear auth:", error);
    }
}


let refreshPromise = null;


async function refreshAccessToken() {
    if (refreshPromise) {
        return refreshPromise;
    }

    refreshPromise = (async () => {
        try {
            const currentAuth = await getStoredAuth();

            if (!currentAuth?.refresh_token) {
                throw new Error("No refresh token available");
            }

            const response = await axios.post(
                `${baseURL}/auth/v1/token?grant_type=refresh_token`,
                {
                    refresh_token: currentAuth.refresh_token,
                },
                {
                    headers: {
                        apikey: apiKey,
                        "Content-Type": "application/json",
                    },
                }
            );

            const newAuth = response.data;

            await saveStoredAuth(newAuth);

            console.log("Access token refreshed");

            return newAuth;
        } catch (error) {
            console.log(
                "REFRESH TOKEN ERROR:",
                error?.response?.data || error?.message
            );

            await clearStoredAuth();

            throw error;
        } finally {
            refreshPromise = null;
        }
    })();

    return refreshPromise;
}

function addAuthInterceptor(client) {
    client.interceptors.request.use(
        async config => {
            const storedAuth = await getStoredAuth();

            if (storedAuth?.access_token) {
                config.headers = config.headers || {};

                config.headers.Authorization =
                    `Bearer ${storedAuth.access_token}`;
            }

            return config;
        },
        error => Promise.reject(error)
    );
}


function addRefreshInterceptor(client) {
    client.interceptors.response.use(
        response => response,

        async error => {
            const originalRequest = error.config;

            if (
                error.response?.status !== 401 ||
                originalRequest?._retry
            ) {
                return Promise.reject(error);
            }

            originalRequest._retry = true;

            try {
                const newAuth = await refreshAccessToken();

                originalRequest.headers =
                    originalRequest.headers || {};

                originalRequest.headers.Authorization =
                    `Bearer ${newAuth.access_token}`;

                return client(originalRequest);
            } catch (refreshError) {
                return Promise.reject(refreshError);
            }
        }
    );
}


addAuthInterceptor(api);
addRefreshInterceptor(api);

addAuthInterceptor(storage);
addRefreshInterceptor(storage);


export default api;