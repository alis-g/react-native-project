import {
    View,
    Text,
    TextInput,
    StyleSheet,
} from 'react-native';

import {
    useCallback,
    useMemo,
    useState,
} from 'react';

import { useFocusEffect } from '@react-navigation/native';

import useAuth from '../contexts/auth-context/useAuth';

import MountainCard from '../components/MountainCard';
import RefreshableScrollView from '../components/RefreashbleScrollView';
import SwipeableCard from '../components/SwipeableCard';
import UserHeader from '../components/UserHeader';
import Loading from '../components/Loading';

import useMountains from '../hooks/useMountains';
import useFavorites from '../hooks/useFavorites';
import useMountainActions from '../hooks/useMountainsActions';

export default function AllMountainsScreen({
    navigation,
}) {
    const { user } = useAuth();

    const {
        mountains,
        loading,
        refreshing,
        refresh,
        loadMountains,
        removeMountain,
    } = useMountains();

    const {
        editMountain,
        deleteMountain,
    } = useMountainActions();

    const {
        favoriteIds,
        toggleFavorite,
    } = useFavorites();

    const [search, setSearch] = useState('');

    useFocusEffect(
        useCallback(() => {
            loadMountains();
        }, [loadMountains])
    );

    const sortedMountains = useMemo(() => {
        return [...mountains].sort(
            (a, b) =>
                new Date(b.created_at) -
                new Date(a.created_at)
        );
    }, [mountains]);

    const filteredMountains = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) {
            return sortedMountains;
        }

        return sortedMountains.filter(
            mountain => {
                const name =
                    mountain.name
                        ?.toLowerCase() || '';

                const location =
                    mountain.location
                        ?.toLowerCase() || '';

                return (
                    name.includes(query) ||
                    location.includes(query)
                );
            }
        );
    }, [sortedMountains, search]);

    return (
        <RefreshableScrollView
            style={styles.container}
            contentContainerStyle={
                styles.content
            }
            showsVerticalScrollIndicator={false}
            onRefresh={refresh}
            refreshing={refreshing}
        >
            <UserHeader
                navigation={navigation}
                title="Mountains"
            />

            <View
                style={styles.searchContainer}
            >
                <Text style={styles.searchIcon}>
                    ⌕
                </Text>

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search mountains..."
                    placeholderTextColor="#8295A8"
                    value={search}
                    onChangeText={setSearch}
                    autoCapitalize="none"
                    autoCorrect={false}
                />
            </View>

            <View
                style={styles.resultsHeader}
            >
                <Text
                    style={styles.resultsTitle}
                >
                    All mountains
                </Text>

                <Text
                    style={styles.resultsCount}
                >
                    {filteredMountains.length}
                </Text>
            </View>

            {loading ? (
                <Loading />
            ) : filteredMountains.length === 0 ? (
                <View
                    style={styles.emptyContainer}
                >
                    <Text
                        style={styles.emptyIcon}
                    >
                        🔍
                    </Text>

                    <Text
                        style={styles.emptyTitle}
                    >
                        No mountains found
                    </Text>

                    <Text
                        style={styles.emptyText}
                    >
                        Try searching for a
                        different mountain or
                        location.
                    </Text>
                </View>
            ) : (
                filteredMountains.map(
                    mountain => {
                        const isOwner =
                            mountain.user_id ===
                            user?.id;

                        const isFavorite =
                            favoriteIds.includes(
                                mountain.id
                            );

                        return (
                            <SwipeableCard
                                key={mountain.id}
                                isOwner={
                                    isOwner
                                }
                                isFavorite={
                                    isFavorite
                                }
                                onEdit={() =>
                                    editMountain(
                                        navigation,
                                        mountain.id
                                    )
                                }
                                onDelete={() =>
                                    deleteMountain(
                                        mountain.id,
                                        () =>
                                            removeMountain(
                                                mountain.id
                                            )
                                    )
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
        </RefreshableScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F7FC',
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 25,
        paddingBottom: 35,
    },

    searchContainer: {
        height: 52,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#D5E2EE',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginBottom: 24,
    },

    searchIcon: {
        fontSize: 25,
        color: '#39709F',
        marginRight: 8,
    },

    searchInput: {
        flex: 1,
        fontSize: 15,
        color: '#183B5B',
    },

    resultsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },

    resultsTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#183B5B',
    },

    resultsCount: {
        minWidth: 30,
        height: 30,
        paddingHorizontal: 9,
        borderRadius: 15,
        backgroundColor: '#DCEBFA',
        color: '#39709F',
        fontSize: 13,
        fontWeight: '700',
        textAlign: 'center',
        textAlignVertical: 'center',
    },

    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 55,
        paddingHorizontal: 25,
    },

    emptyIcon: {
        fontSize: 38,
        marginBottom: 12,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 6,
    },

    emptyText: {
        fontSize: 13,
        color: '#71859A',
        textAlign: 'center',
        lineHeight: 19,
    },
});