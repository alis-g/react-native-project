import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    RefreshControl,
    TouchableOpacity,
} from 'react-native';

import { useCallback, useEffect, useState } from 'react';

import UserHeader from '../components/UserHeader';
import ListCard from '../components/ListCard';
import SwipeableCard from '../components/SwipeableCard';
import Loading from '../components/Loading';

import { mountainsApi } from '../api';
import useFavorites from '../hooks/useFavorites';

export default function MyFavoritesScreen({
    navigation,
}) {
    const {
        favoriteIds,
        toggleFavorite,
    } = useFavorites();

    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadFavoriteMountains = useCallback(
        async (showLoading = true) => {
            if (showLoading) {
                setLoading(true);
            }

            try {
                if (!favoriteIds.length) {
                    setFavorites([]);
                    return;
                }

                const mountains = await Promise.all(
                    favoriteIds.map(mountainId =>
                        mountainsApi.getOne(
                            mountainId
                        )
                    )
                );

                setFavorites(
                    mountains.filter(Boolean)
                );
            } catch (error) {
                console.log(
                    'FAVORITE MOUNTAINS ERROR:',
                    error?.response?.data ||
                    error?.message
                );
            } finally {
                if (showLoading) {
                    setLoading(false);
                }
            }
        },
        [favoriteIds]
    );

    useEffect(() => {
        loadFavoriteMountains();
    }, [loadFavoriteMountains]);

    const refresh = async () => {
        setRefreshing(true);

        await loadFavoriteMountains(false);

        setRefreshing(false);
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={refresh}
                />
            }
        >
            <UserHeader
                navigation={navigation}
                title="My Favorites"
                subtitle="Mountains you saved"
            />

            {loading ? (
                <Loading />
            ) : favorites.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <View style={styles.emptyIconContainer}>
                        <Text style={styles.emptyIcon}>
                            ♡
                        </Text>
                    </View>

                    <Text style={styles.emptyTitle}>
                        No favorites yet
                    </Text>

                    <Text style={styles.emptyText}>
                        Discover beautiful mountains
                        and save the ones you want
                        to visit again.
                    </Text>

                    <TouchableOpacity
                        style={styles.exploreButton}
                        onPress={() =>
                            navigation.navigate(
                                'Main',
                                {
                                    screen:
                                        'AllMountains',
                                }
                            )
                        }
                    >
                        <Text
                            style={
                                styles.exploreIcon
                            }
                        >
                            ⛰
                        </Text>

                        <Text
                            style={
                                styles.exploreButtonText
                            }
                        >
                            Explore Mountains
                        </Text>

                        <Text
                            style={
                                styles.exploreArrow
                            }
                        >
                            →
                        </Text>
                    </TouchableOpacity>
                </View>
            ) : (
                favorites.map(mountain => (
                    <SwipeableCard
                        key={mountain.id}
                        isOwner={false}
                        isFavorite={true}
                        onFavorite={() =>
                            toggleFavorite(
                                mountain.id
                            )
                        }
                    >
                        <ListCard
                            mountain={mountain}
                            onPress={() =>
                                navigation.navigate(
                                    'Details',
                                    {
                                        mountainId:
                                            mountain.id,
                                    }
                                )
                            }
                        />
                    </SwipeableCard>
                ))
            )}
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
        flexGrow: 1,
    },

    emptyContainer: {
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingTop: 55,
    },

    emptyIconContainer: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: '#DCEBF2',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },

    emptyIcon: {
        fontSize: 38,
        color: '#477D91',
    },

    emptyTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#26343A',
        marginBottom: 9,
    },

    emptyText: {
        fontSize: 14,
        lineHeight: 21,
        color: '#71818A',
        textAlign: 'center',
        maxWidth: 300,
        marginBottom: 25,
    },

    exploreButton: {
        width: '100%',
        height: 54,
        borderRadius: 17,
        backgroundColor: '#477D91',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
    },

    exploreIcon: {
        fontSize: 22,
        color: '#FFFFFF',
        marginRight: 10,
    },

    exploreButtonText: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },

    exploreArrow: {
        color: '#FFFFFF',
        fontSize: 22,
    },
});