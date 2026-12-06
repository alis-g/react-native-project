import {
    StyleSheet,
    Text,
    Pressable,
    Alert,
    View,
} from 'react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import useAuth from '../contexts/auth-context/useAuth';

import AuthLayout from '../components/AuthLayout';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';

import {
    emailRules,
    passwordRules,
} from '../utils/validation';
import { getErrorMessage } from '../utils/errorUtils';
import AuthFooter from '../components/AuthFooter';

export default function LoginScreen({ navigation }) {
    const { login } = useAuth();

    const [isLoading, setIsLoading] = useState(false);

    const {
        control,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm({
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const submitHandler = async data => {
        try {
            setIsLoading(true);

            await login(
                data.email.trim(),
                data.password
            );
        } catch (error) {
            setError('password', {
                type: 'server',
                message: 'Invalid email or password.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to continue your adventure."
            footer={
                <AuthFooter
                    text="Don't have an account?"
                    linkText="Register"
                    onPress={() => navigation.navigate('Register')}
                />
            }
        >
            <Controller
                control={control}
                name="email"
                rules={emailRules}
                render={({
                    field: {
                        onChange,
                        onBlur,
                        value,
                    },
                }) => (
                    <FormInput
                        label="Email"
                        icon="✉️"
                        placeholder="you@example.com"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoComplete="email"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                    />
                )}
            />

            {errors.email && (
                <Text style={styles.errorText}>
                    {errors.email.message}
                </Text>
            )}

            <Controller
                control={control}
                name="password"
                rules={passwordRules}
                render={({
                    field: {
                        onChange,
                        onBlur,
                        value,
                    },
                }) => (
                    <FormInput
                        label="Password"
                        icon="🔒"
                        placeholder="Enter your password"
                        secureTextEntry
                        autoComplete="current-password"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                    />
                )}
            />

            {errors.password && (
                <Text style={styles.errorText}>
                    {errors.password.message}
                </Text>
            )}


            <PrimaryButton
                title="Log In"
                onPress={handleSubmit(submitHandler)}
                loading={isLoading}
                disabled={isLoading}
            />
        </AuthLayout>
    );
}

const styles = StyleSheet.create({
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },

    footerText: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.85)',
    },

    footerLink: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
        marginLeft: 8,
    },

    errorText: {
        fontSize: 12,
        color: '#D93636',
        marginTop: -10,
        marginBottom: 12,
    },
});