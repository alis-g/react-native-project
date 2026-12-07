import {
    ActivityIndicator,
    KeyboardAvoidingView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';
import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
    Controller,
    useForm,
} from 'react-hook-form';

import { mountainsApi } from '../api';
import { getErrorMessage } from '../utils/errorUtils';
import {
    requiredRules,
    elevationRules,
} from '../utils/validation';

import PhotoPicker from '../components/PhotoPicker';
import MapComponent from '../components/MapComponent';
import FormInput from '../components/FormInput';
import UserHeader from '../components/UserHeader';
import Loading from '../components/Loading';

import useAuth from '../contexts/auth-context/useAuth';
import useMountainLocation from '../hooks/useMountainLocation';

const EMPTY_FORM = {
    name: '',
    location: '',
    description: '',
    elevation: '',
    difficulty: '',
};

export default function CreateEditMountainScreen({
    navigation,
    route,
}) {
    const isEdit = route?.params?.isEdit === true;
    const mountainId =
        route?.params?.mountainId ?? null;

    const { user, auth } = useAuth();

    const [image, setImage] = useState(null);

    const [isLoading, setIsLoading] =
        useState(false);

    const [pageLoading, setPageLoading] =
        useState(isEdit);

    const [status, setStatus] = useState({
        type: '',
        message: '',
    });

    const {
        control,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: EMPTY_FORM,
    });

    const {
        coordinates,
        locationLoading,
        handleMapLocationSelect,
        handleCurrentLocation,
        setLocationCoordinates,
        resetLocation,
    } = useMountainLocation(location => {
        setValue('location', location, {
            shouldValidate: true,
        });
    });

    /*
     * CREATE MODE
     *
     * AddMountain is a tab and stays mounted.
     * Reset everything every time the tab gets focus.
     */
    useFocusEffect(
        useCallback(() => {
            if (isEdit) {
                return;
            }

            reset(EMPTY_FORM);
            setImage(null);
            resetLocation();

            setStatus({
                type: '',
                message: '',
            });

            setIsLoading(false);
            setPageLoading(false);
        }, [isEdit, reset, resetLocation])
    );

  
    useEffect(() => {
        if (
            !isEdit ||
            !mountainId ||
            !auth?.access_token
        ) {
            if (!isEdit) {
                setPageLoading(false);
            }

            return;
        }

        let cancelled = false;

        const loadMountain = async () => {
            setPageLoading(true);

            setStatus({
                type: '',
                message: '',
            });

            try {
                const mountain =
                    await mountainsApi.getOne(
                        mountainId,
                        auth.access_token
                    );

                if (cancelled) {
                    return;
                }

                if (!mountain) {
                    setStatus({
                        type: 'error',
                        message:
                            'Mountain could not be found.',
                    });

                    return;
                }

                reset({
                    name: mountain.name ?? '',
                    location:
                        mountain.location ?? '',
                    description:
                        mountain.description ??
                        '',
                    elevation:
                        mountain.elevation?.toString() ??
                        '',
                    difficulty:
                        mountain.difficulty ?? '',
                });

                setImage(
                    mountain.image_url ?? null
                );

                if (
                    mountain.latitude != null &&
                    mountain.longitude != null
                ) {
                    setLocationCoordinates({
                        latitude: Number(
                            mountain.latitude
                        ),
                        longitude: Number(
                            mountain.longitude
                        ),
                    });
                }
            } catch (error) {
                if (cancelled) {
                    return;
                }

                console.error(
                    'Failed to fetch mountain:',
                    getErrorMessage(error)
                );

                setStatus({
                    type: 'error',
                    message:
                        'Unable to load mountain information.',
                });
            } finally {
                if (!cancelled) {
                    setPageLoading(false);
                }
            }
        };

        loadMountain();

        return () => {
            cancelled = true;
        };
    }, [
        isEdit,
        mountainId,
        auth?.access_token,
        reset,
        setLocationCoordinates,
    ]);

    const handleCurrentLocationPress =
        async () => {
            setStatus({
                type: '',
                message: '',
            });

            const error =
                await handleCurrentLocation();

            if (error) {
                setStatus({
                    type: 'error',
                    message: error,
                });
            }
        };

    const submitHandler = async data => {
        setStatus({
            type: '',
            message: '',
        });

        if (
            !user?.id ||
            !auth?.access_token
        ) {
            setStatus({
                type: 'error',
                message:
                    'You need to be logged in to save a mountain.',
            });

            return;
        }

        const elevation = Number(
            data.elevation
        );

        const mountain = {
            name: data.name.trim(),
            location: data.location.trim(),
            description:
                data.description.trim(),
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
            elevation,
            difficulty: data.difficulty,
            image_url: image,
        };

        try {
            setIsLoading(true);

            /*
             * EDIT
             */
            if (isEdit) {
                await mountainsApi.update(
                    mountainId,
                    mountain,
                    user.id,
                    auth.access_token
                );

                /*
                 * After editing, completely leave
                 * the Edit screen and go to AllMountains.
                 */
                navigation.reset({
                    index: 0,
                    routes: [
                        {
                            name: 'Main',
                            state: {
                                index: 2,
                                routes: [
                                    {
                                        name: 'HomeTab',
                                    },
                                    {
                                        name: 'AddMountain',
                                    },
                                    {
                                        name: 'AllMountains',
                                    },
                                ],
                            },
                        },
                    ],
                });

                return;
            }

            /*
             * CREATE
             */
            await mountainsApi.create(
                mountain,
                user.id,
                auth.access_token
            );

            navigation.navigate(
                'AllMountains'
            );
        } catch (error) {
            console.error(
                'Failed to save mountain:',
                error?.response?.data || error
            );

            setStatus({
                type: 'error',
                message:
                    getErrorMessage(error),
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (pageLoading) {
        return <Loading />;
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior="padding"
        >
            <ScrollView
                contentContainerStyle={
                    styles.content
                }
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <UserHeader
                    navigation={navigation}
                    title={
                        isEdit
                            ? 'Edit Mountain'
                            : 'Add Mountain'
                    }
                />

                <View style={styles.form}>
                    <PhotoPicker
                        uri={image}
                        onChange={setImage}
                    />

                    <Controller
                        control={control}
                        name="name"
                        rules={requiredRules}
                        render={({
                            field: {
                                onChange,
                                onBlur,
                                value,
                            },
                        }) => (
                            <FormInput
                                label="Mountain Name"
                                placeholder="e.g. Rila"
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                            />
                        )}
                    />

                    {errors.name && (
                        <Text
                            style={
                                styles.errorText
                            }
                        >
                            {errors.name.message}
                        </Text>
                    )}

                    <Controller
                        control={control}
                        name="description"
                        rules={requiredRules}
                        render={({
                            field: {
                                onChange,
                                onBlur,
                                value,
                            },
                        }) => (
                            <FormInput
                                label="Description"
                                placeholder="Describe the mountain..."
                                multiline
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                            />
                        )}
                    />

                    {errors.description && (
                        <Text
                            style={
                                styles.errorText
                            }
                        >
                            {
                                errors
                                    .description
                                    .message
                            }
                        </Text>
                    )}

                    <Controller
                        control={control}
                        name="location"
                        rules={requiredRules}
                        render={({
                            field: {
                                onChange,
                                onBlur,
                                value,
                            },
                        }) => (
                            <FormInput
                                label="Location"
                                placeholder="Search for a mountain or place"
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                            />
                        )}
                    />

                    {errors.location && (
                        <Text
                            style={
                                styles.errorText
                            }
                        >
                            {
                                errors.location
                                    .message
                            }
                        </Text>
                    )}

                    <TouchableOpacity
                        style={
                            styles.currentLocationButton
                        }
                        onPress={
                            handleCurrentLocationPress
                        }
                        activeOpacity={0.75}
                        disabled={
                            locationLoading
                        }
                    >
                        {locationLoading ? (
                            <ActivityIndicator
                                size="small"
                                color="#477D91"
                            />
                        ) : (
                            <Ionicons
                                name="location-outline"
                                size={18}
                                color="#477D91"
                            />
                        )}

                        <Text
                            style={
                                styles.currentLocationText
                            }
                        >
                            {locationLoading
                                ? 'Getting Location...'
                                : 'Use Current Location'}
                        </Text>
                    </TouchableOpacity>

                    <View
                        style={
                            styles.mapWrapper
                        }
                    >
                        <MapComponent
                            coordinates={
                                coordinates
                            }
                            selectable
                            onLocationSelect={
                                handleMapLocationSelect
                            }
                        />

                        <View
                            style={
                                styles.mapHint
                            }
                        >
                            <Text
                                style={
                                    styles.mapHintText
                                }
                            >
                                Tap on the map to
                                select a
                                location
                            </Text>
                        </View>
                    </View>

                    <Controller
                        control={control}
                        name="elevation"
                        rules={elevationRules}
                        render={({
                            field: {
                                onChange,
                                onBlur,
                                value,
                            },
                        }) => (
                            <FormInput
                                label="Elevation (m)"
                                placeholder="e.g. 2925"
                                keyboardType="numeric"
                                value={value}
                                onChangeText={onChange}
                                onBlur={onBlur}
                            />
                        )}
                    />

                    {errors.elevation && (
                        <Text
                            style={
                                styles.errorText
                            }
                        >
                            {
                                errors.elevation
                                    .message
                            }
                        </Text>
                    )}

                    <Text
                        style={styles.label}
                    >
                        Difficulty
                    </Text>

                    <Controller
                        control={control}
                        name="difficulty"
                        rules={requiredRules}
                        render={({
                            field: {
                                onChange,
                                value,
                            },
                        }) => (
                            <View
                                style={
                                    styles.difficultyRow
                                }
                            >
                                {[
                                    'Easy',
                                    'Medium',
                                    'Hard',
                                ].map(
                                    level => (
                                        <TouchableOpacity
                                            key={
                                                level
                                            }
                                            style={[
                                                styles.difficultyButton,
                                                value ===
                                                    level &&
                                                    styles.difficultyButtonActive,
                                            ]}
                                            onPress={() =>
                                                onChange(
                                                    level
                                                )
                                            }
                                            activeOpacity={
                                                0.75
                                            }
                                        >
                                            <Text
                                                style={[
                                                    styles.difficultyText,
                                                    value ===
                                                        level &&
                                                        styles.difficultyTextActive,
                                                ]}
                                            >
                                                {
                                                    level
                                                }
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                )}
                            </View>
                        )}
                    />

                    {errors.difficulty && (
                        <Text
                            style={
                                styles.errorText
                            }
                        >
                            {
                                errors.difficulty
                                    .message
                            }
                        </Text>
                    )}

                    {status.message ? (
                        <View
                            style={[
                                styles.statusMessage,
                                status.type ===
                                    'success'
                                    ? styles.successMessage
                                    : styles.errorMessage,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.statusText,
                                    status.type ===
                                        'success'
                                        ? styles.successText
                                        : styles.errorText,
                                ]}
                            >
                                {
                                    status.message
                                }
                            </Text>
                        </View>
                    ) : null}

                    <TouchableOpacity
                        style={[
                            styles.createButton,
                            isLoading &&
                                styles.createButtonDisabled,
                        ]}
                        onPress={handleSubmit(
                            submitHandler
                        )}
                        activeOpacity={0.8}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <ActivityIndicator
                                    size="small"
                                    color="#FFFFFF"
                                />

                                <Text
                                    style={
                                        styles.createButtonText
                                    }
                                >
                                    {isEdit
                                        ? 'Saving...'
                                        : 'Creating...'}
                                </Text>
                            </>
                        ) : (
                            <Text
                                style={
                                    styles.createButtonText
                                }
                            >
                                {isEdit
                                    ? 'Save Changes'
                                    : 'Create Mountain'}
                            </Text>
                        )}
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F5F7',
    },

    content: {
        padding: 20,
        paddingBottom: 40,
    },

    form: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 22,
        borderWidth: 1,
        borderColor: '#DDE5E8',
    },

    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#35434A',
        marginBottom: 8,
        marginTop: 15,
    },

    currentLocationButton: {
        height: 44,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#D5E2E6',
        backgroundColor: '#F3F8FA',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },

    currentLocationText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#477D91',
        marginLeft: 7,
    },

    mapWrapper: {
        position: 'relative',
    },

    mapHint: {
        position: 'absolute',
        bottom: 42,
        left: 10,
        right: 10,
        backgroundColor:
            'rgba(255,255,255,0.92)',
        borderRadius: 9,
        paddingVertical: 8,
        paddingHorizontal: 12,
        alignItems: 'center',
    },

    mapHintText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#59666C',
    },

    difficultyRow: {
        flexDirection: 'row',
        gap: 10,
    },

    difficultyButton: {
        flex: 1,
        height: 45,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#D7E1E5',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAFCFC',
    },

    difficultyButtonActive: {
        backgroundColor: '#477D91',
        borderColor: '#477D91',
    },

    difficultyText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#59666C',
    },

    difficultyTextActive: {
        color: '#FFFFFF',
    },

    errorText: {
        fontSize: 12,
        color: '#D93636',
        marginTop: -10,
        marginBottom: 12,
    },

    statusMessage: {
        borderRadius: 10,
        padding: 12,
        marginTop: 18,
    },

    successMessage: {
        backgroundColor: '#E8F7EE',
    },

    errorMessage: {
        backgroundColor: '#FDECEC',
    },

    statusText: {
        fontSize: 13,
        fontWeight: '600',
        textAlign: 'center',
    },

    successText: {
        color: '#218739',
    },

    createButton: {
        height: 52,
        borderRadius: 14,
        backgroundColor: '#477D91',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        marginTop: 28,
    },

    createButtonDisabled: {
        opacity: 0.6,
    },

    createButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
        marginLeft: 8,
    },
});