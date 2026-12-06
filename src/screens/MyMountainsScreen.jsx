import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';

import { useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import useAuth from '../contexts/auth-context/useAuth';

import ListCard from '../components/ListCard';
import SwipeableCard from '../components/SwipeableCard';
import UserHeader from '../components/UserHeader';
import Loading from '../components/Loading';

import useMountains from '../hooks/useMountains';
import useMountainActions from '../hooks/useMountainsActions';

export default function MyMountainsScreen({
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

    useFocusEffect(
        useCallback(() => {
            loadMountains();
        }, [loadMountains])
    );

    const userMountains = mountains.filter(
        mountain =>
            mountain.user_id === user?.id
    );

    const elevations = userMountains.map(
        mountain =>
            Number(mountain.elevation) || 0
    );

    const highestMountain = elevations.length
        ? Math.max(...elevations)
        : 0;

    const lowestMountain = elevations.length
        ? Math.min(...elevations)
        : 0;

    const renderMountain = ({ item }) => (
        <SwipeableCard
            isOwner={true}
            onEdit={() =>
                editMountain(
                    navigation,
                    item.id
                )
            }
            onDelete={() =>
                deleteMountain(
                    item.id,
                    () =>
                        removeMountain(
                            item.id
                        )
                )
            }
        >
            <ListCard
                mountain={item}
                onPress={() =>
                    navigation.navigate(
                        'Details',
                        {
                            mountainId: item.id,
                        }
                    )
                }
            />
        </SwipeableCard>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={userMountains}
                keyExtractor={item =>
                    String(item.id)
                }
                renderItem={renderMountain}
                refreshing={refreshing}
                onRefresh={refresh}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={
                    styles.content
                }
                ListHeaderComponent={
                    <View>
                        <UserHeader
                            navigation={navigation}
                            title="My Mountains"
                            subtitle="Your collection"
                        />

                        <View style={styles.stats}>
                            <View style={styles.stat}>
                                <Text
                                    style={
                                        styles.statValue
                                    }
                                >
                                    {
                                        userMountains.length
                                    }
                                </Text>

                                <Text
                                    style={
                                        styles.statLabel
                                    }
                                >
                                    Mountains
                                </Text>
                            </View>

                            <View
                                style={
                                    styles.divider
                                }
                            />

                            <View style={styles.stat}>
                                <Text
                                    style={
                                        styles.statValue
                                    }
                                >
                                    {highestMountain.toLocaleString()}
                                </Text>

                                <Text
                                    style={
                                        styles.statLabel
                                    }
                                >
                                    Highest (m)
                                </Text>
                            </View>

                            <View
                                style={
                                    styles.divider
                                }
                            />

                            <View style={styles.stat}>
                                <Text
                                    style={
                                        styles.statValue
                                    }
                                >
                                    {lowestMountain.toLocaleString()}
                                </Text>

                                <Text
                                    style={
                                        styles.statLabel
                                    }
                                >
                                    Lowest (m)
                                </Text>
                            </View>
                        </View>

                        <Text
                            style={
                                styles.sectionTitle
                            }
                        >
                            Your mountains
                        </Text>
                    </View>
                }
                ListEmptyComponent={
                    loading ? (
                        <Loading />
                    ) : (
                        <View
                            style={
                                styles.emptyContainer
                            }
                        >
                            <Text
                                style={
                                    styles.emptyTitle
                                }
                            >
                                No mountains yet
                            </Text>

                            <Text
                                style={
                                    styles.emptyText
                                }
                            >
                                Start adding mountains
                                to build your collection.
                            </Text>
                        </View>
                    )
                }
                ListFooterComponent={
                    !loading ? (
                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={() =>
                                navigation.navigate('Main', {
                                    screen: 'AddMountain',
                                })
                            }
                        >
                            <Text
                                style={
                                    styles.addButtonIcon
                                }
                            >
                                +
                            </Text>

                            <Text
                                style={
                                    styles.addButtonText
                                }
                            >
                                {userMountains.length
                                    ? 'Add More Mountains'
                                    : 'Add Mountain'}
                            </Text>
                        </TouchableOpacity>
                    ) : null
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F6F9FA',
    },

    content: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 30,
    },

    stats: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#DDE5E8',
        paddingVertical: 18,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        marginTop: 10,
        marginBottom: 24,
    },

    stat: {
        flex: 1,
        alignItems: 'center',
    },

    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#26343A',
    },

    statLabel: {
        marginTop: 4,
        fontSize: 11,
        color: '#71818A',
    },

    divider: {
        width: 1,
        height: 35,
        backgroundColor: '#DDE5E8',
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#26343A',
        marginBottom: 12,
    },

    emptyContainer: {
        alignItems: 'center',
        paddingVertical: 40,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#26343A',
    },

    emptyText: {
        marginTop: 8,
        fontSize: 13,
        color: '#71818A',
        textAlign: 'center',
    },

    addButton: {
        height: 52,
        borderRadius: 16,
        backgroundColor: '#477D91',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 8,
    },

    addButtonIcon: {
        color: '#FFFFFF',
        fontSize: 25,
        fontWeight: '400',
        marginRight: 8,
        marginTop: -2,
    },

    addButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});