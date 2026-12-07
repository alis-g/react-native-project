import {
    useCallback,
    useState,
} from 'react';

import {
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { mountainsApi, favoritesApi } from '../api';
import useAuth from '../contexts/auth-context/useAuth';
import useMountainActions from '../hooks/useMountainsActions';

import Loading from '../components/Loading';

export default function MountainDetailsScreen({
    navigation,
    route,
}) {
    const { mountainId } = route.params;

    const { user } = useAuth();

    const {
        editMountain,
        deleteMountain,
    } = useMountainActions();

    const [mountain, setMountain] = useState(null);
    const [isFavorite, setIsFavorite] = useState(false);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadMountain = useCallback(
        async (showLoading = true) => {
            try {
                if (showLoading) {
                    setLoading(true);
                }

                const data =
                    await mountainsApi.getOne(mountainId);

                setMountain(data);

                if (user?.id) {
                    const favorite =
                        await favoritesApi.isFavorite(
                            user.id,
                            mountainId
                        );

                    setIsFavorite(favorite);
                }
            } catch (error) {
                console.log(
                    'MOUNTAIN DETAILS ERROR:',
                    error?.response?.data ||
                    error?.message ||
                    error
                );
            } finally {
                if (showLoading) {
                    setLoading(false);
                }
            }
        },
        [mountainId, user?.id]
    );

    useFocusEffect(
        useCallback(() => {
            loadMountain();
        }, [loadMountain])
    );

    const refresh = async () => {
        setRefreshing(true);
        await loadMountain(false);
        setRefreshing(false);
    };

    const favoriteHandler = async () => {
        if (!user?.id) {
            return;
        }

        try {
            if (isFavorite) {
                await favoritesApi.remove(
                    user.id,
                    mountainId
                );

                setIsFavorite(false);
            } else {
                await favoritesApi.add(
                    user.id,
                    mountainId
                );

                setIsFavorite(true);
            }
        } catch (error) {
            console.log(
                'FAVORITE ERROR:',
                error?.response?.data ||
                error?.response ||
                error
            );
        }
    };

    if (loading) {
        return <Loading />;
    }

    if (!mountain) {
        return (
            <SafeAreaView style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                    Unable to load mountain.
                </Text>

                <TouchableOpacity
                    style={styles.retryButton}
                    onPress={() => loadMountain()}
                >
                    <Text style={styles.retryButtonText}>
                        Try Again
                    </Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const isOwner =
        user?.id === mountain.user_id;

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={refresh}
                />
            }
        >
            <SafeAreaView>
                <View style={styles.hero}>
                    <Image
                        source={{
                            uri: mountain.image_url,
                        }}
                        style={styles.image}
                    />

                    <View style={styles.overlay} />

                    {!isOwner && (
                        <TouchableOpacity
                            style={styles.favoriteButton}
                            onPress={favoriteHandler}
                            activeOpacity={0.8}
                        >
                            <Ionicons
                                name={
                                    isFavorite
                                        ? 'heart'
                                        : 'heart-outline'
                                }
                                size={25}
                                color="#477D91"
                            />
                        </TouchableOpacity>
                    )}

                    <View style={styles.heroContent}>
                        <Text style={styles.title}>
                            {mountain.name}
                        </Text>

                        <View style={styles.locationRow}>
                            <Ionicons
                                name="location-outline"
                                size={15}
                                color="#FFFFFF"
                            />

                            <Text style={styles.location}>
                                {mountain.location}
                            </Text>
                        </View>
                    </View>
                </View>

                <View style={styles.content}>
                    <Text style={styles.sectionTitle}>
                        Mountain details
                    </Text>

                    <View style={styles.statsContainer}>
                        <View style={styles.statCard}>
                            <Text style={styles.statLabel}>
                                DIFFICULTY
                            </Text>

                            <Text style={styles.difficulty}>
                                {mountain.difficulty}
                            </Text>
                        </View>

                        <View style={styles.statCard}>
                            <Text style={styles.statLabel}>
                                ELEVATION
                            </Text>

                            <Text style={styles.statValue}>
                                {mountain.elevation} m
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.aboutTitle}>
                        About
                    </Text>

                    <Text style={styles.description}>
                        {mountain.description}
                    </Text>

                    {isOwner && (
                        <View style={styles.actions}>
                            <TouchableOpacity
                                style={styles.editButton}
                                onPress={() =>
                                    editMountain(
                                        navigation,
                                        mountainId
                                    )
                                }
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={
                                        styles.editButtonText
                                    }
                                >
                                    Edit Mountain
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={() =>
                                    deleteMountain(
                                        mountainId,
                                        () =>
                                            navigation.goBack()
                                    )
                                }
                                activeOpacity={0.8}
                            >
                                <Text
                                    style={
                                        styles.deleteButtonText
                                    }
                                >
                                    Delete Mountain
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </SafeAreaView>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F5F7',
    },

    hero: {
        height: 330,
        position: 'relative',
    },

    image: {
        width: '100%',
        height: '100%',
    },

    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(24, 52, 62, 0.38)',
    },

    favoriteButton: {
        position: 'absolute',
        top: 20,
        right: 20,
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    heroContent: {
        position: 'absolute',
        left: 20,
        right: 20,
        bottom: 28,
    },

    title: {
        fontSize: 38,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 7,
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    location: {
        flex: 1,
        fontSize: 14,
        fontWeight: '500',
        color: '#FFFFFF',
    },

    content: {
        padding: 20,
        paddingBottom: 40,
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#26343A',
        marginBottom: 14,
    },

    statsContainer: {
        flexDirection: 'row',
        gap: 12,
    },

    statCard: {
        flex: 1,
        minHeight: 105,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DDE5E8',
        padding: 16,
        justifyContent: 'center',
    },

    statLabel: {
        fontSize: 10,
        fontWeight: '800',
        letterSpacing: 0.8,
        color: '#8A989E',
        marginBottom: 8,
    },

    difficulty: {
        fontSize: 24,
        fontWeight: '800',
        color: '#477D91',
    },

    statValue: {
        fontSize: 22,
        fontWeight: '800',
        color: '#26343A',
    },

    aboutTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#26343A',
        marginTop: 28,
        marginBottom: 9,
    },

    description: {
        fontSize: 14,
        lineHeight: 23,
        color: '#71818A',
    },

    actions: {
        marginTop: 28,
        gap: 10,
    },

    editButton: {
        height: 50,
        borderRadius: 14,
        backgroundColor: '#477D91',
        alignItems: 'center',
        justifyContent: 'center',
    },

    editButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },

    deleteButton: {
        height: 50,
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D85C5C',
        alignItems: 'center',
        justifyContent: 'center',
    },

    deleteButtonText: {
        color: '#D85C5C',
        fontSize: 15,
        fontWeight: '700',
    },

    emptyContainer: {
        flex: 1,
        backgroundColor: '#F2F5F7',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },

    emptyText: {
        fontSize: 16,
        color: '#71818A',
        marginBottom: 18,
    },

    retryButton: {
        height: 46,
        paddingHorizontal: 24,
        borderRadius: 13,
        backgroundColor: '#477D91',
        alignItems: 'center',
        justifyContent: 'center',
    },

    retryButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
});