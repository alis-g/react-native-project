import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapComponent({
  mountains = [],
  coordinates,
  onLocationSelect,
  selectable = false,
}) {
  const region = coordinates
    ? {
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        latitudeDelta: 0.15,
        longitudeDelta: 0.15,
      }
    : {
        latitude: 42.7339,
        longitude: 25.4858,
        latitudeDelta: 4.5,
        longitudeDelta: 4.5,
      };

  const mapPressHandler = event => {
    if (!selectable || !onLocationSelect) {
      return;
    }

    const { latitude, longitude } =
      event.nativeEvent.coordinate;

    onLocationSelect({
      latitude,
      longitude,
    });
  };

  return (
    <View style={styles.mapCard}>
      <MapView
        style={styles.map}
        showsUserLocation={true}
        region={region}
        onPress={mapPressHandler}
      >
        {mountains.map(mountain => (
          <Marker
            key={mountain.id}
            coordinate={{
              latitude: Number(mountain.latitude),
              longitude: Number(mountain.longitude),
            }}
            title={mountain.name}
          />
        ))}

        {selectable && coordinates && (
          <Marker
            coordinate={coordinates}
            title="Selected location"
          />
        )}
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
});