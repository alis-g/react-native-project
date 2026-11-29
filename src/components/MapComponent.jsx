import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapComponent({ mountains = [] }) {
    return (
        <View style={styles.mapCard}>
            <MapView
                style={styles.map}
                showsUserLocation={true}
                initialRegion={{
                    latitude: 42.7339,
                    longitude: 25.4858,
                    latitudeDelta: 4.5,
                    longitudeDelta: 4.5,
                }}
            >
                {mountains.map((route) => (
                    <Marker
                        key={route.id}
                        coordinate={{
                            latitude: route.latitude,
                            longitude: route.longitude,
                        }}
                        title={route.name}
                    />
                ))}
            </MapView>
        </View>
    );
}

const styles = StyleSheet.create({
    mapCard: {
        height: 190,
        backgroundColor: '#DCE9EE',
        borderRadius: 22,
        overflow: 'hidden',
        marginBottom: 32,
    },

    map: {
        width: '100%',
        height: '100%',
    },

    bottomSpace: {
        height: 25,
    },
})