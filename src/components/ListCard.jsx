import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

export default function ListCard({
    mountain,
    onPress,
}) {
    return (
        <TouchableOpacity
            style={styles.mountainCard}
            activeOpacity={0.8}
            onPress={onPress}
        >
            {mountain.image_url ? (
                <Image
                    source={{ uri: mountain.image_url }}
                    style={styles.mountainImage}
                />
            ) : (
                <View style={styles.iconContainer}>
                    <Ionicons
                        name="mountain-outline"
                        size={25}
                        color="#477D91"
                    />
                </View>
            )}

            <View style={styles.mountainInfo}>
                <Text style={styles.mountainTitle}>
                    {mountain.name}
                </Text>

                <View style={styles.locationRow}>
                    <Ionicons
                        name="location-outline"
                        size={14}
                        color="#71818A"
                    />

                    <Text style={styles.mountainLocation}>
                        {mountain.location}
                    </Text>
                </View>

                <View style={styles.details}>
                    <View style={styles.detailRow}>
                        <Ionicons
                            name="trending-up-outline"
                            size={14}
                            color="#59666C"
                        />

                        <Text style={styles.detail}>
                            {Number(
                                mountain.elevation || 0
                            ).toLocaleString()} m
                        </Text>
                    </View>

                    <Text style={styles.detail}>
                        {mountain.difficulty}
                    </Text>
                </View>
            </View>

            <Ionicons
                name="chevron-forward"
                size={21}
                color="#9AA3A8"
            />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    mountainCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DDE5E8',
        padding: 15,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },

    mountainImage: {
        width: 52,
        height: 52,
        borderRadius: 15,
        marginRight: 13,
    },

    iconContainer: {
        width: 52,
        height: 52,
        borderRadius: 15,
        backgroundColor: '#E6F0F3',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 13,
    },

    mountainInfo: {
        flex: 1,
    },

    mountainTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#26343A',
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },

    mountainLocation: {
        color: '#71818A',
        fontSize: 12,
        marginLeft: 4,
        flex: 1,
    },

    details: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 14,
    },

    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },

    detail: {
        color: '#59666C',
        fontSize: 12,
    },
});