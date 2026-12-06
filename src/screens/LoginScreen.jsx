import { StyleSheet, Text, Pressable, Alert } from 'react-native';
import { useState } from 'react';

import useAuth from '../contexts/auth-context/useAuth';

import AuthLayout from '../components/AuthLayout';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';

export default function LoginScreen({ navigation }) {
    const { login } = useAuth();

    const [values, setValues] = useState({
        email: '',
        password: '',
    });

    const [isLoading, setIsLoading] = useState(false);

    const changeHandler = (name, value) => {
        setValues(state => ({
            ...state,
            [name]: value,
        }));
    };

    const submitHandler = async () => {
        if (!values.email.trim() || !values.password) {
            Alert.alert(
                'Missing information',
                'Please enter your email and password.'
            );
            return;
        }

        try {
            setIsLoading(true);

            await login(
                values.email.trim(),
                values.password
            );
        } catch (error) {
            Alert.alert(
                'Login failed',
                error.message || 'Something went wrong.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to continue your adventure."
            footer={
                <Text style={styles.footerText}>
                    Don't have an account?{' '}
                    <Pressable
                        onPress={() =>
                            navigation.navigate('Register')
                        }
                    >
                        <Text style={styles.footerLink}>
                            Register
                        </Text>
                    </Pressable>
                </Text>
            }
        >
            <FormInput
                label="Email"
                icon="✉️"
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                value={values.email}
                onChangeText={text =>
                    changeHandler('email', text)
                }
            />

            <FormInput
                label="Password"
                icon="🔒"
                placeholder="Enter your password"
                secureTextEntry
                autoComplete="current-password"
                value={values.password}
                onChangeText={text =>
                    changeHandler('password', text)
                }
            />

            <Pressable
                style={styles.forgotButton}
                onPress={() => {}}
            >
                <Text style={styles.forgotText}>
                    Forgot password?
                </Text>
            </Pressable>

            <PrimaryButton
                title="Log In"
                onPress={submitHandler}
                loading={isLoading}
                disabled={isLoading}
            />
        </AuthLayout>
    );
}

const styles = StyleSheet.create({
    footerText: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.85)',
    },

    footerLink: {
        fontWeight: '700',
        color: '#FFFFFF',
    },

    forgotButton: {
        alignSelf: 'flex-end',
        marginTop: -4,
        marginBottom: 18,
    },

    forgotText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#39709F',
    },
});