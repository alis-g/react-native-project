import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';
import {
    useCallback,
    useState,
} from 'react';
import { useFocusEffect } from '@react-navigation/native';

import useAuth from '../contexts/auth-context/useAuth';
import useMountains from '../hooks/useMountains';
import useFavorites from '../hooks/useFavorites';

export default function ProfileScreen({
    navigation,
}) {
    const {
        logout,
        userName,
        user,
    } = useAuth();

    const {
        mountains,
        loadMountains,
    } = useMountains();

    const {
        favoriteIds,
    } = useFavorites();

    const [loggingOut, setLoggingOut] =
        useState(false);

    const [loadingStats, setLoadingStats] =
        useState(true);

    const loadProfileData = useCallback(
        async () => {
            setLoadingStats(true);

            try {
                await loadMountains();
            } finally {
                setLoadingStats(false);
            }
        },
        [loadMountains]
    );

    useFocusEffect(
        useCallback(() => {
            loadProfileData();
        }, [loadProfileData])
    );

    const name =
        userName?.trim() || 'User';

    const email =
        user?.email || 'No email available';

    const avatarLetter =
        name.charAt(0).toUpperCase();

    const myMountainsCount =
        mountains.filter(
            mountain =>
                mountain.user_id === user?.id
        ).length;

    const favoritesCount =
        favoriteIds.length;

    const handleLogout = async () => {
        if (loggingOut) {
            return;
        }

        try {
            setLoggingOut(true);
            await logout();
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={
                styles.content
            }
            showsVerticalScrollIndicator={false}
        >
            <Text style={styles.title}>
                Profile
            </Text>

            <View style={styles.profileCard}>
                <View style={styles.avatar}>
                    <Text
                        style={
                            styles.avatarText
                        }
                    >
                        {avatarLetter}
                    </Text>
                </View>

                <View
                    style={styles.profileInfo}
                >
                    <Text
                        style={styles.name}
                        numberOfLines={1}
                    >
                        {name}
                    </Text>

                    <Text
                        style={styles.email}
                        numberOfLines={1}
                    >
                        {email}
                    </Text>
                </View>
            </View>

            <Text
                style={styles.sectionTitle}
            >
                My activity
            </Text>

            <View
                style={styles.statsContainer}
            >
                <TouchableOpacity
                    style={styles.statCard}
                    onPress={() =>
                        navigation.navigate(
                            'MyFavorites'
                        )
                    }
                    activeOpacity={0.8}
                >
                    <View
                        style={
                            styles.statIconContainer
                        }
                    >
                        <Ionicons
                            name="heart-outline"
                            size={20}
                            color="#39709F"
                        />
                    </View>

                    {loadingStats ? (
                        <ActivityIndicator
                            size="small"
                            color="#39709F"
                            style={
                                styles.statLoader
                            }
                        />
                    ) : (
                        <Text
                            style={
                                styles.statNumber
                            }
                        >
                            {favoritesCount}
                        </Text>
                    )}

                    <Text
                        style={
                            styles.statLabel
                        }
                    >
                        Favorites
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.statCard}
                    onPress={() =>
                        navigation.navigate(
                            'MyMountains'
                        )
                    }
                    activeOpacity={0.8}
                >
                    <View
                        style={
                            styles.statIconContainer
                        }
                    >
                        <Ionicons
                            name="trail-sign-outline"
                            size={20}
                            color="#39709F"
                        />
                    </View>

                    {loadingStats ? (
                        <ActivityIndicator
                            size="small"
                            color="#39709F"
                            style={
                                styles.statLoader
                            }
                        />
                    ) : (
                        <Text
                            style={
                                styles.statNumber
                            }
                        >
                            {myMountainsCount}
                        </Text>
                    )}

                    <Text
                        style={
                            styles.statLabel
                        }
                    >
                        My mountains
                    </Text>
                </TouchableOpacity>
            </View>

            <Text
                style={styles.sectionTitle}
            >
                Account
            </Text>

            <View style={styles.menuCard}>
                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() =>
                        navigation.navigate(
                            'MyFavorites'
                        )
                    }
                    activeOpacity={0.75}
                >
                    <View
                        style={
                            styles.menuIcon
                        }
                    >
                        <Ionicons
                            name="heart-outline"
                            size={21}
                            color="#39709F"
                        />
                    </View>

                    <View
                        style={
                            styles.menuTextContainer
                        }
                    >
                        <Text
                            style={
                                styles.menuTitle
                            }
                        >
                            Favorite mountains
                        </Text>

                        <Text
                            style={
                                styles.menuSubtitle
                            }
                        >
                            Mountains you saved
                        </Text>
                    </View>

                    <Ionicons
                        name="chevron-forward"
                        size={20}
                        color="#9AA9B8"
                    />
                </TouchableOpacity>

                <View
                    style={styles.divider}
                />

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() =>
                        navigation.navigate(
                            'MyMountains'
                        )
                    }
                    activeOpacity={0.75}
                >
                    <View
                        style={
                            styles.menuIcon
                        }
                    >
                        <Ionicons
                            name="trail-sign-outline"
                            size={21}
                            color="#39709F"
                        />
                    </View>

                    <View
                        style={
                            styles.menuTextContainer
                        }
                    >
                        <Text
                            style={
                                styles.menuTitle
                            }
                        >
                            My mountains
                        </Text>

                        <Text
                            style={
                                styles.menuSubtitle
                            }
                        >
                            Mountains you created
                        </Text>
                    </View>

                    <Ionicons
                        name="chevron-forward"
                        size={20}
                        color="#9AA9B8"
                    />
                </TouchableOpacity>

                <View
                    style={styles.divider}
                />

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() =>
                        navigation.navigate(
                            'Info'
                        )
                    }
                    activeOpacity={0.75}
                >
                    <View
                        style={
                            styles.menuIcon
                        }
                    >
                        <Ionicons
                            name="information-circle-outline"
                            size={21}
                            color="#39709F"
                        />
                    </View>

                    <View
                        style={
                            styles.menuTextContainer
                        }
                    >
                        <Text
                            style={
                                styles.menuTitle
                            }
                        >
                            Information
                        </Text>

                        <Text
                            style={
                                styles.menuSubtitle
                            }
                        >
                            About AboveAll
                        </Text>
                    </View>

                    <Ionicons
                        name="chevron-forward"
                        size={20}
                        color="#9AA9B8"
                    />
                </TouchableOpacity>

                <View
                    style={styles.divider}
                />

                <TouchableOpacity
                    style={styles.menuItem}
                    onPress={handleLogout}
                    disabled={loggingOut}
                    activeOpacity={0.75}
                >
                    <View
                        style={[
                            styles.menuIcon,
                            styles.logoutIcon,
                        ]}
                    >
                        {loggingOut ? (
                            <ActivityIndicator
                                size="small"
                                color="#C94B4B"
                            />
                        ) : (
                            <Ionicons
                                name="log-out-outline"
                                size={21}
                                color="#C94B4B"
                            />
                        )}
                    </View>

                    <View
                        style={
                            styles.menuTextContainer
                        }
                    >
                        <Text
                            style={[
                                styles.menuTitle,
                                styles.logoutTitle,
                            ]}
                        >
                            {loggingOut
                                ? 'Logging out...'
                                : 'Logout'}
                        </Text>

                        <Text
                            style={
                                styles.menuSubtitle
                            }
                        >
                            Sign out from your account
                        </Text>
                    </View>

                    {!loggingOut && (
                        <Ionicons
                            name="chevron-forward"
                            size={20}
                            color="#9AA9B8"
                        />
                    )}
                </TouchableOpacity>
            </View>

            <View style={styles.tipCard}>
                <View
                    style={
                        styles.tipIconContainer
                    }
                >
                    <Text
                        style={styles.tipEmoji}
                    >
                        🏔️
                    </Text>
                </View>

                <View
                    style={styles.tipContent}
                >
                    <Text
                        style={styles.tipTitle}
                    >
                        Keep exploring
                    </Text>

                    <Text
                        style={styles.tipText}
                    >
                        Discover new mountains,
                        save your favorites and
                        find your next adventure
                        with AboveAll.
                    </Text>
                </View>
            </View>

            <Text
                style={styles.version}
            >
                AboveAll • Version 1.0
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F7FC',
    },

    content: {
        padding: 20,
        paddingTop: 25,
        paddingBottom: 35,
    },

    title: {
        fontSize: 30,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 20,
    },

    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#DCE7F1',
        marginBottom: 28,
    },

    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#DCEBFA',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },

    avatarText: {
        fontSize: 26,
        fontWeight: '800',
        color: '#39709F',
    },

    profileInfo: {
        flex: 1,
    },

    name: {
        fontSize: 21,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 4,
    },

    email: {
        fontSize: 13,
        color: '#71859A',
    },

    sectionTitle: {
        fontSize: 21,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 14,
    },

    statsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 28,
    },

    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        paddingVertical: 15,
        paddingHorizontal: 10,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#DCE7F1',
    },

    statIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: '#E5F0FA',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 7,
    },

    statNumber: {
        fontSize: 22,
        fontWeight: '900',
        color: '#39709F',
        marginBottom: 3,
    },

    statLoader: {
        height: 27,
        marginBottom: 3,
    },

    statLabel: {
        fontSize: 12,
        color: '#71859A',
    },

    menuCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#DCE7F1',
        marginBottom: 22,
        overflow: 'hidden',
    },

    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },

    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#E5F0FA',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 13,
    },

    logoutIcon: {
        backgroundColor: '#FDEEEE',
    },

    menuTextContainer: {
        flex: 1,
    },

    menuTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#183B5B',
        marginBottom: 3,
    },

    logoutTitle: {
        color: '#C94B4B',
    },

    menuSubtitle: {
        fontSize: 12,
        color: '#8B9AAF',
    },

    divider: {
        height: 1,
        backgroundColor: '#E8EFF5',
        marginLeft: 69,
    },

    tipCard: {
        backgroundColor: '#E5F0FA',
        borderRadius: 18,
        padding: 18,
        borderWidth: 1,
        borderColor: '#D5E2EE',
        flexDirection: 'row',
        alignItems: 'flex-start',
    },

    tipIconContainer: {
        width: 42,
        height: 42,
        borderRadius: 13,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },

    tipEmoji: {
        fontSize: 21,
    },

    tipContent: {
        flex: 1,
    },

    tipTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#39709F',
        marginBottom: 6,
    },

    tipText: {
        fontSize: 13,
        lineHeight: 20,
        color: '#52708A',
    },

    version: {
        textAlign: 'center',
        color: '#8B9AAF',
        fontSize: 12,
        marginTop: 25,
    },
});