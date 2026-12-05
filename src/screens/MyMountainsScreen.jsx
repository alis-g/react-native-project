import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    FlatList,
    Alert,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';

import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import { mountainsApi } from '../api';
import useAuth from '../contexts/auth-context/useAuth';

import ListCard from '../components/ListCard';
import SwipeableCard from '../components/SwipeableCard';

export default function MyMountainsScreen({ navigation }) {
    const { user } = useAuth();

    const [mountains, setMountains] = useState([]);
    const [refreshing, setRefreshing] = useState(false);

    const loadMountains = async () => {
        try {
            const data = await mountainsApi.getAll();

            const userMountains = data.filter(
                mountain => mountain.user_id === user?.id
            );

            setMountains(userMountains);
        } catch (error) {
            console.log('LOAD MOUNTAINS ERROR:', error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadMountains();
        }, [user?.id])
    );

    const handleRefresh = async () => {
        setRefreshing(true);

        try {
            await loadMountains();
        } finally {
            setRefreshing(false);
        }
    };

    const handleEdit = mountain => {
        navigation.navigate('EditMountain', {
            mountainId: mountain.id,
        });
    };

    const handleDelete = mountain => {
        Alert.alert(
            'Delete mountain',
            `Are you sure you want to delete "${mountain.name}"?`,
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await mountainsApi.remove(mountain.id);

                            setMountains(current =>
                                current.filter(
                                    item => item.id !== mountain.id
                                )
                            );
                        } catch (error) {
                            console.log(
                                'DELETE MOUNTAIN ERROR:',
                                error
                            );

                            Alert.alert(
                                'Error',
                                'The mountain could not be deleted.'
                            );
                        }
                    },
                },
            ]
        );
    };

    const elevations = mountains.map(
        mountain => Number(mountain.elevation) || 0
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
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item)}
        >
            <ListCard
                mountain={item}
                onPress={() =>
                    navigation.navigate('Details', {
                        mountainId: item.id,
                    })
                }
            />
        </SwipeableCard>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={mountains}
                keyExtractor={item => String(item.id)}
                renderItem={renderMountain}
                refreshing={refreshing}
                onRefresh={handleRefresh}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.content}
                ListHeaderComponent={
                    <>
                        <View style={styles.header}>
                            <View>
                                <Text style={styles.title}>
                                    My Mountains
                                </Text>

                                <Text style={styles.subtitle}>
                                    Mountains you have added
                                </Text>
                            </View>

                            <TouchableOpacity
                                style={styles.addButton}
                                onPress={() =>
                                    navigation.navigate('AddMountain')
                                }
                                activeOpacity={0.8}
                            >
                                <Ionicons
                                    name="add"
                                    size={27}
                                    color="#FFFFFF"
                                />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.statsContainer}>
                            <View style={styles.stat}>
                                <Text style={styles.statNumber}>
                                    {mountains.length}
                                </Text>

                                <Text style={styles.statText}>
                                    Added
                                </Text>
                            </View>

                            <View style={styles.stat}>
                                <Text style={styles.statNumber}>
                                    {highestMountain.toLocaleString()} m
                                </Text>

                                <Text style={styles.statText}>
                                    Highest
                                </Text>
                            </View>

                            <View style={styles.stat}>
                                <Text style={styles.statNumber}>
                                    {lowestMountain.toLocaleString()} m
                                </Text>

                                <Text style={styles.statText}>
                                    Lowest
                                </Text>
                            </View>
                        </View>

                        <Text style={styles.sectionTitle}>
                            My Mountains
                        </Text>
                    </>
                }
                ListEmptyComponent={
                    <View style={styles.emptyCard}>
                        <View style={styles.emptyIcon}>
                            <Ionicons
                                name="mountain-outline"
                                size={32}
                                color="#477D91"
                            />
                        </View>

                        <Text style={styles.emptyTitle}>
                            No mountains yet
                        </Text>

                        <Text style={styles.emptyText}>
                            Add your first mountain and it will appear here.
                        </Text>

                        <TouchableOpacity
                            style={styles.emptyButton}
                            onPress={() =>
                                navigation.navigate('AddMountain')
                            }
                            activeOpacity={0.8}
                        >
                            <Text style={styles.emptyButtonText}>
                                Add Mountain
                            </Text>
                        </TouchableOpacity>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F5F7',
    },

    content: {
        padding: 20,
        paddingTop: 25,
        paddingBottom: 40,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },

    title: {
        fontSize: 30,
        fontWeight: '800',
        color: '#26343A',
    },

    subtitle: {
        fontSize: 14,
        color: '#71818A',
        marginTop: 5,
    },

    addButton: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#477D91',
        justifyContent: 'center',
        alignItems: 'center',
    },

    statsContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 30,
    },

    stat: {
        flex: 1,
        height: 92,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DDE5E8',
        alignItems: 'center',
        justifyContent: 'center',
    },

    statNumber: {
        fontSize: 18,
        fontWeight: '800',
        color: '#477D91',
    },

    statText: {
        fontSize: 11,
        color: '#71818A',
        marginTop: 5,
        textAlign: 'center',
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#26343A',
        marginBottom: 14,
    },

    emptyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DDE5E8',
        padding: 28,
        alignItems: 'center',
    },

    emptyIcon: {
        width: 64,
        height: 64,
        borderRadius: 20,
        backgroundColor: '#E6F0F3',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#26343A',
    },

    emptyText: {
        fontSize: 13,
        color: '#71818A',
        textAlign: 'center',
        marginTop: 7,
        lineHeight: 19,
    },

    emptyButton: {
        marginTop: 18,
        backgroundColor: '#477D91',
        paddingHorizontal: 20,
        paddingVertical: 11,
        borderRadius: 12,
    },

    emptyButtonText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
});