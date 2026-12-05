import { useNavigation } from '@react-navigation/native';
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function MountainCard({
    id,
    image_url,
    name,
    location,
    difficulty,
    altitude,
}) {
    const navigation = useNavigation();

    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.92}
            onPress={() =>
                navigation.navigate('Details', {
                    mountainId: id,
                })
            }
        >
            <View style={styles.imageContainer}>
                {image_url ? (
                    <Image
                        source={{ uri: image_url }}
                        style={styles.image}
                    />
                ) : (
                    <View style={styles.imagePlaceholder} />
                )}

                <View style={styles.difficultyBadge}>
                    <View style={styles.dot} />

                    <Text style={styles.difficultyText}>
                        {difficulty}
                    </Text>
                </View>
            </View>

            <View style={styles.content}>
                <Text
                    style={styles.name}
                    numberOfLines={1}
                >
                    {name}
                </Text>

                <View style={styles.infoRow}>
                    <View style={styles.locationRow}>
                        <Text style={styles.locationIcon}>
                            ●
                        </Text>

                        <Text
                            style={styles.location}
                            numberOfLines={1}
                        >
                            {location}
                        </Text>
                    </View>

                    {altitude && (
                        <Text style={styles.altitude}>
                            {altitude} m
                        </Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        marginBottom: 18,
        overflow: 'hidden',

        borderWidth: 1,
        borderColor: '#E1E9EE',

        shadowColor: '#183B5B',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 10,

        elevation: 4,
    },

    imageContainer: {
        width: '100%',
        height: 200,
        position: 'relative',
        backgroundColor: '#E8EEF1',
    },

    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },

    imagePlaceholder: {
        width: '100%',
        height: '100%',
        backgroundColor: '#E8EEF1',
    },

    difficultyBadge: {
        position: 'absolute',
        top: 13,
        right: 13,

        flexDirection: 'row',
        alignItems: 'center',

        backgroundColor: 'rgba(255, 255, 255, 0.94)',

        paddingHorizontal: 11,
        paddingVertical: 6,

        borderRadius: 10,
    },

    dot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: '#477D91',
        marginRight: 6,
    },

    difficultyText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#39709F',
        textTransform: 'capitalize',
    },

    content: {
        paddingHorizontal: 16,
        paddingVertical: 13,
    },

    name: {
        fontSize: 19,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 8,
    },

    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 12,
    },

    locationIcon: {
        fontSize: 7,
        color: '#6E9BB5',
        marginRight: 7,
    },

    location: {
        flex: 1,
        fontSize: 13,
        color: '#71859A',
        fontWeight: '500',
    },

    altitude: {
        fontSize: 13,
        fontWeight: '700',
        color: '#477D91',
    },
});