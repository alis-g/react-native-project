import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, View, TouchableOpacity, Image } from "react-native";

export default function RecommendedMountains({
    id,
    image_url,
    name,
    location,
    
}) {
    const navigation = useNavigation()
    return (
        <TouchableOpacity
            style={styles.mountainCard}
            onPress={() =>
                navigation.navigate('Details', {
                    mountainId: id,
                })
            }
        >
            <View style={styles.mountainImageContainer}>
                <Image
                    style={styles.mountainImage}
                    source={{ uri: image_url }}
                />
            </View>

            <View style={styles.mountainInfo}>
                <Text style={styles.mountainTitle}>{name}</Text>

                <Text style={styles.mountainLocation}>
                    {location}
                </Text>

                <View style={styles.mountainDetails}>
                    <Text style={styles.detail}>🥾 8.4 km</Text>
                    <Text style={styles.detail}>⏱️ 3h 20m</Text>
                </View>
            </View>

            <Text style={styles.distance}>3.2 km</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    mountainCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 15,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
    },

    mountainImageContainer: {
        width: 55,
        height: 55,
        borderRadius: 28,
        backgroundColor: '#DCE8DE',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },

    mountainImage: {
        width: 75,
        height: 75,
        borderRadius: 100,
    },

    mountainInfo: {
        flex: 1,
    },

    mountainTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#1F3D2B',
    },

    mountainLocation: {
        color: '#777',
        fontSize: 13,
        marginTop: 4,
    },

    mountainDetails: {
        flexDirection: 'row',
        marginTop: 7,
        gap: 12,
    },

    detail: {
        color: '#555',
        fontSize: 12,
    },

    distance: {
        color: '#315C3B',
        fontWeight: 'bold',
        fontSize: 12,
    },
});