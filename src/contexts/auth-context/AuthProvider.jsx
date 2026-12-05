import { Alert } from "react-native";
import { authApi } from "../../api";
import useSecureState from "../../hooks/useSecureState";
import AuthContext from "./AuthContext";
import { getErrorMessage } from "../../utils/errorUtils";

export default function AuthProvider({ children }) {
    const [auth, setAuth] = useSecureState('auth', null);
    const user = auth?.user
    const userName = user?.user_metadata?.displayName || 'User'

    const register = async (email, password, fullName) => {
        try {
            const result = await authApi.register(
                email,
                password,
                fullName
            );

            setAuth(result);
            return result;
        } catch (error) {
            Alert.alert(
                'Registration failed',
                getErrorMessage(error)
            );

            throw error;
        }
    };

const login = async (email, password) => {
    try {
        const result = await authApi.login(
            email,
            password
        );

        console.log('LOGIN RESULT:', result);
        console.log('ACCESS TOKEN:', result?.access_token);
        console.log('USER ID:', result?.user?.id);

        setAuth(result);

        return result;
    } catch (error) {
        Alert.alert(
            'Login failed',
            getErrorMessage(error)
        );

        throw error;
    }
};

const logout = async () => {
    try {
        if (auth?.access_token) {
            try {
                await authApi.logout(auth.access_token);
            } catch (error) {
                console.log('Server logout failed:', error.response?.data);

                if (error.response?.data?.error_code !== 'bad_jwt') {
                    throw error;
                }
            }
        }

        setAuth(null);
    } catch (error) {
        Alert.alert(
            'Logout failed',
            getErrorMessage(error)
        );

        throw error;
    }
};
    const value = {
        auth,
        user,
        userName,
        register,
        login,
        logout,
        isAuthenticated: !!auth,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}