import {
    StyleSheet,
    Text,
} from 'react-native';
import { useState } from 'react';
import {
    Controller,
    useForm,
} from 'react-hook-form';

import useAuth from '../contexts/auth-context/useAuth';

import AuthLayout from '../components/AuthLayout';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';
import AuthFooter from '../components/AuthFooter';

import {
    fullNameRules,
    emailRules,
    passwordRules,
} from '../utils/validation';

import { getErrorMessage } from '../utils/errorUtils';

export default function RegisterScreen({ navigation }) {
    const { register } = useAuth();

    const [isLoading, setIsLoading] = useState(false);

    const {
        control,
        handleSubmit,
        setError,
        watch,
        formState: { errors },
    } = useForm({
        defaultValues: {
            fullName: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    });

    const password = watch('password');

    const submitHandler = async data => {
        try {
            setIsLoading(true);

            await register(
                data.email.trim(),
                data.password,
                data.fullName.trim()
            );
        } catch (error) {
            setError('email', {
                type: 'server',
                message: getErrorMessage(
                    error,
                    'Registration failed.'
                ),
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Create your account and start exploring new mountains."
            footer={
                <AuthFooter
                    text="Already have an account?"
                    linkText="Login"
                    onPress={() =>
                        navigation.navigate('Login')
                    }
                />
            }
        >
            <Controller
                control={control}
                name="fullName"
                rules={fullNameRules}
                render={({
                    field: {
                        onChange,
                        onBlur,
                        value,
                    },
                }) => (
                    <FormInput
                        label="Full Name"
                        icon="👤"
                        placeholder="Alex Traveler"
                        autoCapitalize="words"
                        autoComplete="name"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                    />
                )}
            />

            {errors.fullName && (
                <Text style={styles.errorText}>
                    {errors.fullName.message}
                </Text>
            )}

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
                        placeholder="At least 6 characters"
                        secureTextEntry
                        autoComplete="new-password"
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

            <Controller
                control={control}
                name="confirmPassword"
                rules={{
                    required: 'Please confirm your password',
                    validate: value =>
                        value === password ||
                        'Passwords do not match',
                }}
                render={({
                    field: {
                        onChange,
                        onBlur,
                        value,
                    },
                }) => (
                    <FormInput
                        label="Confirm Password"
                        icon="🔒"
                        placeholder="Repeat your password"
                        secureTextEntry
                        autoComplete="new-password"
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                    />
                )}
            />

            {errors.confirmPassword && (
                <Text style={styles.errorText}>
                    {errors.confirmPassword.message}
                </Text>
            )}

            <PrimaryButton
                title="Create Account"
                onPress={handleSubmit(submitHandler)}
                loading={isLoading}
                disabled={isLoading}
            />
        </AuthLayout>
    );
}

const styles = StyleSheet.create({
    errorText: {
        fontSize: 12,
        color: '#D93636',
        marginTop: -10,
        marginBottom: 12,
    },
});