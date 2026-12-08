import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    RefreshControl,
} from 'react-native';

import {
    useEffect,
    useMemo,
    useState,
} from 'react';

import * as Location from 'expo-location';

import MapComponent from '../components/MapComponent';
import UserHeader from '../components/UserHeader';
import MountainCard from '../components/MountainCard';
import SwipeableCard from '../components/SwipeableCard';
import Loading from '../components/Loading';

import useMountains from '../hooks/useMountains';
import useFavorites from '../hooks/useFavorites';
import useAuth from '../contexts/auth-context/useAuth';

export default function HomeScreen({ navigation }) {
    useEffect(() => {
        const requestLocationPermission = async () => {
            await Location.requestForegroundPermissionsAsync();
        };

        requestLocationPermission();
    }, []);

    const {
        mountains,
        loading,
        refresh,
    } = useMountains();

    const {
        favoriteIds,
        toggleFavorite,
    } = useFavorites();

    const {
        user,
    } = useAuth();

    const [refreshing, setRefreshing] =
        useState(false);

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await refresh();
        } finally {
            setRefreshing(false);
        }
    };

    const recommendedMountains = useMemo(() => {
        const shuffled = [...mountains];

        for (
            let i = shuffled.length - 1;
            i > 0;
            i--
        ) {
            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [
                shuffled[i],
                shuffled[j],
            ] = [
                shuffled[j],
                shuffled[i],
            ];
        }

        return shuffled.slice(0, 3);
    }, [mountains]);

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={handleRefresh}
                />
            }
        >
            <UserHeader
                navigation={navigation}
                title="Explore"
            />

            <TouchableOpacity
                style={styles.startCard}
                onPress={() =>
                    navigation.navigate(
                        'AddMountain'
                    )
                }
            >
                <View style={styles.startContent}>
                    <Text style={styles.startTitle}>
                        🏔️ Share Explored Mountains
                    </Text>

                    <Text style={styles.startText}>
                        Show others beautiful places around you
                    </Text>
                </View>

                <View style={styles.arrowContainer}>
                    <Text style={styles.arrow}>
                        →
                    </Text>
                </View>
            </TouchableOpacity>

            <View style={styles.sectionHeader}>
                <View>
                    <Text style={styles.sectionTitle}>
                        Nearby
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        Mountains close to you
                    </Text>
                </View>

                <Text style={styles.location}>
                    📍 Near you
                </Text>
            </View>

            <MapComponent
                mountains={mountains}
            />

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    Recommended
                </Text>

                <TouchableOpacity
                    onPress={() =>
                        navigation.navigate(
                            'AllMountains'
                        )
                    }
                >
                    <Text style={styles.seeAll}>
                        See all
                    </Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <Loading />
            ) : (
                recommendedMountains.map(
                    mountain => {
                        const isFavorite =
                            favoriteIds.includes(
                                mountain.id
                            );

                        const isOwner =
                            mountain.user_id ===
                            user?.id;

                        return (
                            <SwipeableCard
                                key={mountain.id}
                                isOwner={isOwner}
                                isFavorite={
                                    isFavorite
                                }
                                onFavorite={() =>
                                    toggleFavorite(
                                        mountain.id
                                    )
                                }
                            >
                                <MountainCard
                                    {...mountain}
                                />
                            </SwipeableCard>
                        );
                    }
                )
            )}

            <View style={styles.bottomSpace} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F5F7',
        paddingHorizontal: 20,
    },

    startCard: {
        backgroundColor: '#477D91',
        borderRadius: 22,
        padding: 21,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },

    startContent: {
        flex: 1,
        paddingRight: 15,
    },

    startTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
    },

    startText: {
        color: '#E6F0F3',
        fontSize: 13,
        marginTop: 7,
        lineHeight: 19,
    },

    arrowContainer: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: '#5D8FA1',
        justifyContent: 'center',
        alignItems: 'center',
    },

    arrow: {
        color: '#FFFFFF',
        fontSize: 25,
    },

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 13,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#26343A',
    },

    sectionSubtitle: {
        color: '#71818A',
        marginTop: 4,
        fontSize: 13,
    },

    location: {
        color: '#477D91',
        fontSize: 13,
        fontWeight: '600',
    },

    seeAll: {
        color: '#477D91',
        fontSize: 14,
        fontWeight: '600',
    },

    bottomSpace: {
        height: 30,
    },
});