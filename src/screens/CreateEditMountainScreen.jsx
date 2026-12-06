import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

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

    const [pageLoading, setPageLoading] = useState(isEdit);
    const [isLoading, setIsLoading] = useState(false);
    const [locationLoading, setLocationLoading] =
        useState(false);

    const [status, setStatus] = useState({
        type: '',
        message: '',
    });

    const changeHandler = (name, value) => {
        setValues(current => ({
            ...current,
            [name]: value,
        }));

        setStatus({
            type: '',
            message: '',
        });
    };

    useEffect(() => {
        if (!isEdit || !mountainId || !auth?.access_token) {
            setPageLoading(false);
            return;
        }

        const loadMountain = async () => {
            try {
                const mountain =
                    await mountainsApi.getOne(
                        mountainId,
                        auth.access_token
                    );

                if (!mountain) {
                    setStatus({
                        type: 'error',
                        message:
                            'Mountain could not be found.',
                    });

                    return;
                }

                setValues({
                    name: mountain.name ?? '',
                    location: mountain.location ?? '',
                    description:
                        mountain.description ?? '',
                    elevation:
                        mountain.elevation?.toString() ?? '',
                    difficulty:
                        mountain.difficulty ?? '',
                });

                setImage(mountain.image_url ?? null);

                if (
                    mountain.latitude != null &&
                    mountain.longitude != null
                ) {
                    setCoordinates({
                        latitude: Number(
                            mountain.latitude
                        ),
                        longitude: Number(
                            mountain.longitude
                        ),
                    });
                }
            } catch (error) {
                console.log(
                    'FAILED TO FETCH MOUNTAIN:',
                    getErrorMessage(error)
                );

                setStatus({
                    type: 'error',
                    message:
                        'Unable to load mountain information.',
                });
            } finally {
                setPageLoading(false);
            }
        };

        loadMountain();
    }, [
        isEdit,
        mountainId,
        auth?.access_token,
    ]);

    const useCurrentLocationHandler = async () => {
        setLocationLoading(true);

        try {
            const { status: permissionStatus } =
                await Location.requestForegroundPermissionsAsync();

            if (permissionStatus !== 'granted') {
                setStatus({
                    type: 'error',
                    message:
                        'Location permission is required.',
                });

                return;
            }

            const currentLocation =
                await Location.getCurrentPositionAsync({});

            const {
                latitude,
                longitude,
            } = currentLocation.coords;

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
                    'REVERSE GEOCODING FAILED:',
                    error
                );
            }

            setStatus({
                type: 'success',
                message:
                    'Current location selected successfully.',
            });
        } catch (error) {
            console.log(
                'LOCATION ERROR:',
                error
            );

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
            [
                'name',
                'Please enter a mountain name.',
            ],
            [
                'location',
                'Please select a location.',
            ],
            [
                'description',
                'Please enter a description.',
            ],
            [
                'elevation',
                'Please enter the mountain elevation.',
            ],
            [
                'difficulty',
                'Please select a difficulty.',
            ],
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

        const elevation = Number(
            values.elevation
        );

        if (
            Number.isNaN(elevation) ||
            elevation <= 0
        ) {
            setStatus({
                type: 'error',
                message:
                    'Please enter a valid elevation.',
            });

            return;
        }

        const mountain = {
            name: values.name.trim(),
            location: values.location.trim(),
            description:
                values.description.trim(),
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
                    ? 'Mountain updated successfully.'
                    : 'Mountain created successfully.',
            });

            setTimeout(() => {
                if (isEdit) {
                    navigation.navigate(
                        'Details',
                        {
                            mountainId,
                        }
                    );
                } else {
                    navigation.navigate(
                        'AllMountains'
                    );
                }
            }, 800);
        } catch (error) {
            console.log(
                'FAILED TO SAVE MOUNTAIN:',
                error?.response?.data ||
                error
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
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <UserHeader
                navigation={navigation}
                title={
                    isEdit
                        ? 'Edit Mountain'
                        : 'Create Mountain'
                }
            />

            <View style={styles.form}>
                <PhotoPicker
                    image={image}
                    setImage={setImage}
                />

                <FormInput
                    label="Mountain name"
                    value={values.name}
                    onChangeText={value =>
                        changeHandler(
                            'name',
                            value
                        )
                    }
                    placeholder="Enter mountain name"
                />

                <FormInput
                    label="Description"
                    value={values.description}
                    onChangeText={value =>
                        changeHandler(
                            'description',
                            value
                        )
                    }
                    placeholder="Describe the mountain"
                    multiline
                />

                <FormInput
                    label="Location"
                    value={values.location}
                    onChangeText={value =>
                        changeHandler(
                            'location',
                            value
                        )
                    }
                    placeholder="Select a location"
                />

                <TouchableOpacity
                    style={[
                        styles.currentLocationButton,
                        locationLoading &&
                            styles.buttonDisabled,
                    ]}
                    onPress={
                        useCurrentLocationHandler
                    }
                    disabled={
                        locationLoading ||
                        isLoading
                    }
                    activeOpacity={0.8}
                >
                    {locationLoading ? (
                        <>
                            <ActivityIndicator
                                size="small"
                                color="#477D91"
                            />

                            <Text
                                style={
                                    styles.currentLocationText
                                }
                            >
                                Getting location...
                            </Text>
                        </>
                    ) : (
                        <Text
                            style={
                                styles.currentLocationText
                            }
                        >
                            Use Current Location
                        </Text>
                    )}
                </TouchableOpacity>

                <View style={styles.mapWrapper}>
                    <MapComponent
                        coordinates={coordinates}
                        selectable
                        onLocationSelect={
                            setCoordinates
                        }
                    />

                    <Text style={styles.mapHintText}>
                        Tap on the map to select a location.
                    </Text>
                </View>

                <FormInput
                    label="Elevation"
                    value={values.elevation}
                    onChangeText={value =>
                        changeHandler(
                            'elevation',
                            value
                        )
                    }
                    placeholder="Enter elevation in meters"
                    keyboardType="numeric"
                />

                <Text style={styles.label}>
                    Difficulty
                </Text>

                <View style={styles.difficultyRow}>
                    {[
                        'Easy',
                        'Moderate',
                        'Hard',
                    ].map(level => (
                        <TouchableOpacity
                            key={level}
                            style={[
                                styles.difficultyButton,
                                values.difficulty ===
                                    level &&
                                    styles.difficultyButtonActive,
                            ]}
                            onPress={() =>
                                changeHandler(
                                    'difficulty',
                                    level
                                )
                            }
                            activeOpacity={0.8}
                        >
                            <Text
                                style={[
                                    styles.difficultyText,
                                    values.difficulty ===
                                        level &&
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
        color: '#26343A',
        marginBottom: 8,
    },

    currentLocationButton: {
        height: 46,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#B9CED6',
        backgroundColor: '#F5FAFC',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
        marginTop: 4,
        marginBottom: 18,
    },

    currentLocationText: {
        color: '#477D91',
        fontSize: 14,
        fontWeight: '700',
    },

    buttonDisabled: {
        opacity: 0.6,
    },

    mapWrapper: {
        marginBottom: 20,
    },

    mapHintText: {
        fontSize: 12,
        color: '#8A989E',
        marginTop: 8,
    },

    difficultyRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 4,
    },

    difficultyButton: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#DDE5E8',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },

    difficultyButtonActive: {
        backgroundColor: '#E6F0F3',
        borderColor: '#477D91',
    },

    difficultyText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#71818A',
    },

    difficultyTextActive: {
        color: '#477D91',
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
        gap: 9,
        marginTop: 20,
    },

    createButtonDisabled: {
        opacity: 0.65,
    },

    createButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});