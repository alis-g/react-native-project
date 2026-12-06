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
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

import { mountainsApi } from '../api';
import { getErrorMessage } from '../utils/errorUtils';

import PhotoPicker from '../components/PhotoPicker';
import MapComponent from '../components/MapComponent';
import FormInput from '../components/FormInput';
import UserHeader from '../components/UserHeader';
import Loading from '../components/Loading';

import useAuth from '../contexts/auth-context/useAuth';

export default function CreateEditMountainScreen({
    navigation,
    route,
}) {
    const isEdit = !!route?.params?.isEdit;
    const mountainId = route?.params?.mountainId;

    const { user, auth } = useAuth();

    const [image, setImage] = useState(null);

    const [values, setValues] = useState({
        name: '',
        location: '',
        description: '',
        elevation: '',
        difficulty: '',
    });

    const [coordinates, setCoordinates] = useState({
        latitude: 42.7339,
        longitude: 25.4858,
    });

    const [isLoading, setIsLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(isEdit);
    const [locationLoading, setLocationLoading] = useState(false);

    const [status, setStatus] = useState({
        type: '',
        message: '',
    });

    const changeHandler = (name, value) => {
        setValues(current => ({
            ...current,
            [name]: value,
        }));

        if (status.type === 'error') {
            setStatus({
                type: '',
                message: '',
            });
        }
    };

    useEffect(() => {
        if (!isEdit || !mountainId || !auth?.access_token) {
            setPageLoading(false);
            return;
        }

        const loadMountain = async () => {
            try {
                const mountain = await mountainsApi.getOne(
                    mountainId,
                    auth.access_token
                );

                if (!mountain) {
                    setStatus({
                        type: 'error',
                        message: 'Mountain could not be found.',
                    });
                    return;
                }

                setValues({
                    name: mountain.name ?? '',
                    location: mountain.location ?? '',
                    description: mountain.description ?? '',
                    elevation:
                        mountain.elevation?.toString() ?? '',
                    difficulty: mountain.difficulty ?? '',
                });

                setImage(mountain.image_url ?? null);

                if (
                    mountain.latitude != null &&
                    mountain.longitude != null
                ) {
                    setCoordinates({
                        latitude: Number(mountain.latitude),
                        longitude: Number(mountain.longitude),
                    });
                }
            } catch (error) {
                console.error(
                    'Failed to fetch mountain:',
                    getErrorMessage(error)
                );

                setStatus({
                    type: 'error',
                    message: 'Unable to load mountain information.',
                });
            } finally {
                setPageLoading(false);
            }
        };

        loadMountain();
    }, [isEdit, mountainId, auth?.access_token]);

    const useCurrentLocationHandler = async () => {
        setStatus({
            type: '',
            message: '',
        });

        setLocationLoading(true);

        try {
            const { status } =
                await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                setStatus({
                    type: 'error',
                    message:
                        'Permission to access your location is required.',
                });
                return;
            }

            const currentLocation =
                await Location.getCurrentPositionAsync({});

            const { latitude, longitude } =
                currentLocation.coords;

            setCoordinates({
                latitude,
                longitude,
            });

            try {
                const result =
                    await Location.reverseGeocodeAsync({
                        latitude,
                        longitude,
                    });

                if (result.length) {
                    const place = result[0];

                    const locationName = [
                        place.name,
                        place.city,
                        place.country,
                    ]
                        .filter(Boolean)
                        .join(', ');

                    changeHandler(
                        'location',
                        locationName
                    );
                }
            } catch (error) {
                console.log(
                    'Reverse geocoding failed:',
                    error
                );
            }
        } catch (error) {
            setStatus({
                type: 'error',
                message:
                    'Unable to get your current location.',
            });
        } finally {
            setLocationLoading(false);
        }
    };

    const submitHandler = async () => {
        setStatus({
            type: '',
            message: '',
        });

        if (!user?.id || !auth?.access_token) {
            setStatus({
                type: 'error',
                message:
                    'You need to be logged in to save a mountain.',
            });
            return;
        }

        const fields = [
            ['name', 'Please enter a mountain name.'],
            ['location', 'Please select a location.'],
            ['description', 'Please enter a description.'],
            ['elevation', 'Please enter the mountain elevation.'],
            ['difficulty', 'Please select a difficulty.'],
        ];

        for (const [field, message] of fields) {
            if (!values[field]?.trim()) {
                setStatus({
                    type: 'error',
                    message,
                });
                return;
            }
        }

        const elevation = Number(values.elevation);

        if (Number.isNaN(elevation) || elevation <= 0) {
            setStatus({
                type: 'error',
                message: 'Please enter a valid elevation.',
            });
            return;
        }

        const mountain = {
            name: values.name.trim(),
            location: values.location.trim(),
            description: values.description.trim(),
            latitude: coordinates.latitude,
            longitude: coordinates.longitude,
            elevation,
            difficulty: values.difficulty,
            image_url: image,
        };

        try {
            setIsLoading(true);

            if (isEdit) {
                await mountainsApi.update(
                    mountainId,
                    mountain,
                    user.id,
                    auth.access_token
                );
            } else {
                await mountainsApi.create(
                    mountain,
                    user.id,
                    auth.access_token
                );
            }

            setStatus({
                type: 'success',
                message: isEdit
                    ? 'Mountain updated successfully!'
                    : 'Mountain created successfully!',
            });

            setTimeout(() => {
                if (isEdit) {
                    navigation.navigate('Details', {
                        mountainId,
                    });
                } else {
                    navigation.navigate('AllMountains');
                }
            }, 800);
        } catch (error) {
            console.error(
                'Failed to save mountain:',
                error?.response?.data || error
            );

            setStatus({
                type: 'error',
                message: getErrorMessage(error),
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
            contentContainerStyle={styles.content}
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

                <FormInput
                    label="Mountain Name"
                    placeholder="e.g. Rila"
                    value={values.name}
                    onChangeText={text =>
                        changeHandler('name', text)
                    }
                />

                <FormInput
                    label="Description"
                    placeholder="Describe the mountain..."
                    multiline
                    value={values.description}
                    onChangeText={text =>
                        changeHandler('description', text)
                    }
                />

                <FormInput
                    label="Location"
                    placeholder="Search for a mountain or place"
                    value={values.location}
                    onChangeText={text =>
                        changeHandler('location', text)
                    }
                />

                <TouchableOpacity
                    style={styles.currentLocationButton}
                    onPress={useCurrentLocationHandler}
                    activeOpacity={0.75}
                    disabled={locationLoading}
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

                    <Text style={styles.currentLocationText}>
                        {locationLoading
                            ? 'Getting Location...'
                            : 'Use Current Location'}
                    </Text>
                </TouchableOpacity>

                <View style={styles.mapWrapper}>
                    <MapComponent
                        coordinates={coordinates}
                        selectable
                        onLocationSelect={setCoordinates}
                    />

                    <View style={styles.mapHint}>
                        <Text style={styles.mapHintText}>
                            Tap on the map to select a location
                        </Text>
                    </View>
                </View>

                <FormInput
                    label="Elevation (m)"
                    placeholder="e.g. 2925"
                    keyboardType="numeric"
                    value={values.elevation}
                    onChangeText={text =>
                        changeHandler('elevation', text)
                    }
                />

                <Text style={styles.label}>
                    Difficulty
                </Text>

                <View style={styles.difficultyRow}>
                    {['Easy', 'Medium', 'Hard'].map(level => (
                        <TouchableOpacity
                            key={level}
                            style={[
                                styles.difficultyButton,
                                values.difficulty === level &&
                                    styles.difficultyButtonActive,
                            ]}
                            onPress={() =>
                                changeHandler(
                                    'difficulty',
                                    level
                                )
                            }
                            activeOpacity={0.75}
                        >
                            <Text
                                style={[
                                    styles.difficultyText,
                                    values.difficulty === level &&
                                        styles.difficultyTextActive,
                                ]}
                            >
                                {level}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {status.message ? (
                    <View
                        style={[
                            styles.statusMessage,
                            status.type === 'success'
                                ? styles.successMessage
                                : styles.errorMessage,
                        ]}
                    >
                        <Text
                            style={[
                                styles.statusText,
                                status.type === 'success'
                                    ? styles.successText
                                    : styles.errorText,
                            ]}
                        >
                            {status.message}
                        </Text>
                    </View>
                ) : null}

                <TouchableOpacity
                    style={[
                        styles.createButton,
                        isLoading &&
                            styles.createButtonDisabled,
                    ]}
                    onPress={submitHandler}
                    activeOpacity={0.8}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <ActivityIndicator
                                size="small"
                                color="#FFFFFF"
                            />

                            <Text style={styles.createButtonText}>
                                {isEdit
                                    ? 'Saving...'
                                    : 'Creating...'}
                            </Text>
                        </>
                    ) : (
                        <Text style={styles.createButtonText}>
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
        backgroundColor: 'rgba(255,255,255,0.92)',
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

    errorText: {
        color: '#D93636',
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