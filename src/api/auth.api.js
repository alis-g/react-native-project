import { auth } from "./api"

export const register = async(email, password, name) => {
    const result = await auth.post('/signup', {
        email,
        password,
        data: {
        displayName: name
        }
    })

    return result.data
}

export const login = async (email, password) => {
    const result = await auth.post('/token?grant_type=password', {
        email,
        password
    })

    return result.data
}
export const logout = async (accessToken) => {
    const result = await auth.post(
        '/logout',
        null,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );

    return result.data;
};