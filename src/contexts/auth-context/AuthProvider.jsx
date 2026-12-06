import { Alert } from 'react-native';
import { useState } from 'react';

import { authApi } from '../../api';
import useSecureState from '../../hooks/useSecureState';
import AuthContext from './AuthContext';
import { getErrorMessage } from '../../utils/errorUtils';

import AuthLoading from '../../components/AuthLoading';

export default function AuthProvider({ children }) {
    const [auth, setAuth, authLoading] =
        useSecureState('auth', null);

    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const user = auth?.user;

    const userName =
        user?.user_metadata?.displayName || 'User';

    const register = async (
        email,
        password,
        fullName
    ) => {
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
            console.log(
                'ACCESS TOKEN:',
                result?.access_token
            );
            console.log(
                'USER ID:',
                result?.user?.id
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

    const logout = async () => {
        try {
            setIsLoggingOut(true);

            if (auth?.access_token) {
                try {
                    await authApi.logout(
                        auth.access_token
                    );
                } catch (error) {
                    console.log(
                        'Server logout failed:',
                        error.response?.data
                    );

                    if (
                        error.response?.data?.error_code !==
                        'bad_jwt'
                    ) {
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
        } finally {
            setIsLoggingOut(false);
        }
    };

    if (authLoading) {
        return <AuthLoading />;
    }

    const value = {
        auth,
        user,
        userName,
        register,
        login,
        logout,
        isLoggingOut,
        isAuthenticated: !!auth,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}