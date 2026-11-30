import { StyleSheet, Text, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import useAuth from '../contexts/auth-context/useAuth';

import AuthLayout from '../components/AuthLayout';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';

export default function RegisterScreen({ navigation }) {
    const { register } = useAuth();

    const [values, setValues] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [isLoading, setIsLoading] = useState(false);

    const changeHandler = (name, value) => {
        setValues(state => ({
            ...state,
            [name]: value,
        }));
    };

    const submitHandler = async () => {
      console.log('pressed');
      
        if (
            !values.fullName.trim() ||
            !values.email.trim() ||
            !values.password ||
            !values.confirmPassword
        ) {
            Alert.alert(
                'Missing information',
                'Please fill in all fields.'
            );
            return;
        }
        console.log('2');
        

        if (values.password.length < 6) {
            Alert.alert(
                'Invalid password',
                'Password must be at least 6 characters.'
            );
            return;
        }

        if (values.password !== values.confirmPassword) {
            Alert.alert(
                'Passwords do not match',
                'Please make sure both passwords are the same.'
            );
            return;
        }

        try {
            setIsLoading(true);
          console.log('3');
          
            await register(
                values.email.trim(),
                values.password,
                values.fullName.trim()
            );
            console.log('4');
            
        } catch (error) {
          console.log('5');
          
            Alert.alert(
                'Registration failed',
                error.message || 'Something went wrong.'
            );
        } finally {
          console.log('6');
          
            setIsLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Create your account and start exploring new mountains."
            footer={
                <Text style={styles.footerText}>
                    Already have an account?{' '}
                    <Pressable
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.footerLink}>
                            Log In
                        </Text>
                    </Pressable>
                </Text>
            }
        >
            <FormInput
                label="Full Name"
                icon="👤"
                placeholder="Alex Traveler"
                autoCapitalize="words"
                autoComplete="name"
                value={values.fullName}
                onChangeText={(text) =>
                    changeHandler('fullName', text)
                }
            />

            <FormInput
                label="Email"
                icon="✉️"
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                value={values.email}
                onChangeText={(text) =>
                    changeHandler('email', text)
                }
            />

            <FormInput
                label="Password"
                icon="🔒"
                placeholder="At least 6 characters"
                secureTextEntry
                autoComplete="new-password"
                value={values.password}
                onChangeText={(text) =>
                    changeHandler('password', text)
                }
            />

            <FormInput
                label="Confirm Password"
                icon="🔒"
                placeholder="Repeat your password"
                secureTextEntry
                autoComplete="new-password"
                value={values.confirmPassword}
                onChangeText={(text) =>
                    changeHandler('confirmPassword', text)
                }
            />

            <PrimaryButton
                title={isLoading ? 'Creating Account...' : 'Create Account'}
                onPress={submitHandler}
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
});