
import {
    useCallback,
    useState,
} from 'react';

import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';
import { useFocusEffect } from '@react-navigation/native';

import { mountainsApi, favoritesApi } from '../api';
import useAuth from '../contexts/auth-context/useAuth';
import UserHeader from '../components/UserHeader';

export default function MountainDetailsScreen({ navigation, route }) {
    const { mountainId } = route.params;

    const { user, auth } = useAuth();

    const [mountain, setMountain] = useState(null);
    const [isFavorite, setIsFavorite] = useState(false);

    useFocusEffect(
        useCallback(() => {
            const loadMountain = async () => {
                try {
                    const data = await mountainsApi.getOne(mountainId);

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
                    Alert.alert(
                        'Error',
                        error.message
                    );
                }
            };

            loadMountain();
        }, [mountainId, user?.id])
    );

const favoriteHandler = async () => {
    if (!user?.id) {
        Alert.alert(
            'Authentication error',
            'You need to be logged in.'
        );
        return;
    }

    try {
        console.log('Favorite:', {
            userId: user.id,
            mountainId,
            isFavorite,
        });

        if (isFavorite) {
            const result = await favoritesApi.remove(
                user.id,
                mountainId
            );

            console.log('Removed favorite:', result);
            setIsFavorite(false);
        } else {
            const result = await favoritesApi.add(
                user.id,
                mountainId
            );

            console.log('Added favorite:', result);
            setIsFavorite(true);
        }
    } catch (error) {
        console.log(
            'FAVORITE ERROR:',
            error?.response?.data || error?.response || error
        );

        Alert.alert(
            'Error',
            error?.response?.data?.message ||
            error?.message ||
            'Unable to update favorites.'
        );
    }
};
    const editHandler = () => {
        navigation.navigate('EditMountain', {
            isEdit: true,
            mountainId,
        });
    };

    const deleteHandler = () => {
        Alert.alert(
            'Delete mountain',
            'Are you sure you want to delete this mountain?',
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
                            await mountainsApi.remove(
                                mountainId,
                                user?.id,
                                auth?.access_token
                            );

                            navigation.goBack();
                        } catch (error) {
                            Alert.alert(
                                'Delete failed',
                                error.message
                            );
                        }
                    },
                },
            ]
        );
    };

    if (!mountain) {
        return null;
    }

    const isOwner = user?.id === mountain.user_id;

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
      
            <View style={styles.hero}>
                <Image
                    source={{
                        uri: mountain.image_url,
                    }}
                    style={styles.image}
                />

                <View style={styles.overlay} />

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
                            onPress={editHandler}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.editButtonText}>
                                Edit Mountain
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={deleteHandler}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.deleteButtonText}>
                                Delete Mountain
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}

                <View style={styles.commentsHeader}>
                    <Text style={styles.commentsTitle}>
                        Comments
                    </Text>

                    <Text style={styles.commentsCount}>
                        3
                    </Text>
                </View>

                <View style={styles.commentCard}>
                    <View style={styles.commentTop}>
                        <Text style={styles.commentName}>
                            Alex
                        </Text>

                        <Text style={styles.commentDate}>
                            2 days ago
                        </Text>
                    </View>

                    <Text style={styles.commentText}>
                        Amazing mountain and incredible views.
                    </Text>
                </View>

                <View style={styles.commentCard}>
                    <View style={styles.commentTop}>
                        <Text style={styles.commentName}>
                            Maria
                        </Text>

                        <Text style={styles.commentDate}>
                            1 week ago
                        </Text>
                    </View>

                    <Text style={styles.commentText}>
                        The landscape around the lakes is beautiful.
                    </Text>
                </View>

                <View style={styles.commentCard}>
                    <View style={styles.commentTop}>
                        <Text style={styles.commentName}>
                            Daniel
                        </Text>

                        <Text style={styles.commentDate}>
                            2 weeks ago
                        </Text>
                    </View>

                    <Text style={styles.commentText}>
                        Definitely worth visiting. One of my
                        favorite mountains so far.
                    </Text>
                </View>
            </View>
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

    commentsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 30,
        marginBottom: 14,
    },

    commentsTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#26343A',
    },

    commentsCount: {
        marginLeft: 9,
        minWidth: 28,
        height: 28,
        paddingHorizontal: 8,
        borderRadius: 14,
        backgroundColor: '#E6F0F3',
        color: '#477D91',
        fontSize: 12,
        fontWeight: '800',
        textAlign: 'center',
        textAlignVertical: 'center',
    },

    commentCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#DDE5E8',
        padding: 15,
        marginBottom: 11,
    },

    commentTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },

    commentName: {
        fontSize: 14,
        fontWeight: '800',
        color: '#26343A',
    },

    commentDate: {
        fontSize: 11,
        color: '#9AA3A8',
    },

    commentText: {
        fontSize: 14,
        lineHeight: 21,
        color: '#71818A',
    },
});
