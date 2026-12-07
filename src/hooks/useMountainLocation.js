import { useCallback, useState } from 'react';
import * as Location from 'expo-location';

const DEFAULT_COORDINATES = {
    latitude: 42.7339,
    longitude: 25.4858,
};

export default function useMountainLocation(setLocationValue) {
    const [coordinates, setCoordinatesState] =
        useState(DEFAULT_COORDINATES);

    const [locationLoading, setLocationLoading] =
        useState(false);

    const reverseGeocode = useCallback(
        async ({ latitude, longitude }) => {
            try {
                const result =
                    await Location.reverseGeocodeAsync({
                        latitude,
                        longitude,
                    });

                if (!result.length) {
                    return;
                }

                const place = result[0];

                const locationName = [
                    place.name,
                    place.city,
                    place.region,
                    place.country,
                ]
                    .filter(Boolean)
                    .join(', ');

                setLocationValue(locationName);
            } catch (error) {
                console.log(
                    'Reverse geocoding failed:',
                    error
                );
            }
        },
        [setLocationValue]
    );

    const handleMapLocationSelect = useCallback(
        async newCoordinates => {
            setCoordinatesState(newCoordinates);

            await reverseGeocode(newCoordinates);
        },
        [reverseGeocode]
    );

    const handleCurrentLocation = useCallback(async () => {
        setLocationLoading(true);

        try {
            const { status } =
                await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                throw new Error(
                    'Permission to access your location is required.'
                );
            }

            const currentLocation =
                await Location.getCurrentPositionAsync({});

            const newCoordinates = {
                latitude:
                    currentLocation.coords.latitude,
                longitude:
                    currentLocation.coords.longitude,
            };

            setCoordinatesState(newCoordinates);

            await reverseGeocode(newCoordinates);

            return null;
        } catch (error) {
            return (
                error.message ||
                'Unable to get your current location.'
            );
        } finally {
            setLocationLoading(false);
        }
    }, [reverseGeocode]);

    const setLocationCoordinates = useCallback(
        newCoordinates => {
            setCoordinatesState(newCoordinates);
        },
        []
    );

    const resetLocation = useCallback(() => {
        setCoordinatesState(DEFAULT_COORDINATES);
        setLocationLoading(false);
    }, []);

    return {
        coordinates,
        locationLoading,
        handleMapLocationSelect,
        handleCurrentLocation,
        setLocationCoordinates,
        resetLocation,
    };
}