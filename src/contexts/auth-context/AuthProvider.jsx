import { Alert } from "react-native";
import { authApi } from "../../api";
import useSecureState from "../../hooks/useSecureState";
import AuthContext from "./AuthContext";
import { getErrorMessage } from "../../utils/errorUtils";

export default function AuthProvider({ children }) {
    const [auth, setAuth] = useSecureState('auth', null);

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

    const logout = () => {
        setAuth(null);
    };

    const value = {
        auth,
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