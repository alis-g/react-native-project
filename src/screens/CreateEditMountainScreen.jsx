import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import MapView, { Marker } from 'react-native-maps';
import { useState } from 'react';

export default function CreateEditMountainScreen() {
  const [image, setImage] = useState(null);

  const [values, setValues] = useState({
    name: '',
    location: '',
    description: '',
    altitude: '',
    difficulty: '',
  });

  const [coordinates, setCoordinates] = useState({
    latitude: 42.7339,
    longitude: 25.4858,
  });

  const changeHandler = (name, value) => {
    setValues(state => ({
      ...state,
      [name]: value,
    }));
  };

  const chooseFromGalleryHandler = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert(
        'Permission required',
        'Permission to access gallery is required.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (result.canceled) {
      return;
    }

    setImage(result.assets[0].uri);
  };

  const useCurrentLocationHandler = async () => {
    const { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Location permission',
        'Permission to access your location is required.'
      );
      return;
    }

    const currentLocation =
      await Location.getCurrentPositionAsync({});

    const latitude = currentLocation.coords.latitude;
    const longitude = currentLocation.coords.longitude;

    setCoordinates({
      latitude,
      longitude,
    });

    try {
      const result = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (result.length > 0) {
        const place = result[0];

        const locationName = [
          place.name,
          place.city,
          place.country,
        ]
          .filter(Boolean)
          .join(', ');

        changeHandler('location', locationName);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const mapPressHandler = event => {
    const { latitude, longitude } =
      event.nativeEvent.coordinate;

    setCoordinates({
      latitude,
      longitude,
    });
  };

  const submitHandler = () => {
    if (!values.name.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter a mountain name.'
      );
      return;
    }

    if (!values.location.trim()) {
      Alert.alert(
        'Missing information',
        'Please select a location.'
      );
      return;
    }

    if (!values.description.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter a description.'
      );
      return;
    }

    if (!values.altitude.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter the mountain altitude.'
      );
      return;
    }

    if (!values.difficulty) {
      Alert.alert(
        'Missing information',
        'Please select a difficulty.'
      );
      return;
    }

    const mountain = {
      name: values.name.trim(),
      location: values.location.trim(),
      description: values.description.trim(),
      latitude: coordinates.latitude,
      longitude: coordinates.longitude,
      altitude: Number(values.altitude),
      difficulty: values.difficulty,
      image_url: image,
    };

    console.log('Mountain:', mountain);

    // mountainsApi.create(mountain)
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        Add Mountain
      </Text>

      <Text style={styles.subtitle}>
        Share a beautiful mountain and help others discover new places.
      </Text>

      <View style={styles.form}>

        {/* PHOTO */}

        <Text style={styles.label}>
          Mountain Photo
        </Text>

        <View style={styles.photoArea}>
          <Text style={styles.photoIcon}>
            🏔️
          </Text>

          <Text style={styles.photoTitle}>
            {image
              ? 'Photo selected'
              : 'Add a mountain photo'}
          </Text>

          <Text style={styles.photoSubtitle}>
            Choose a photo that shows the mountain
          </Text>

          <TouchableOpacity
            style={styles.photoButton}
            onPress={chooseFromGalleryHandler}
            activeOpacity={0.75}
          >
            <Text style={styles.photoButtonIcon}>
              🖼️
            </Text>

            <Text style={styles.photoButtonText}>
              {image
                ? 'Change Photo'
                : 'Choose from Gallery'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* NAME */}

        <Text style={styles.label}>
          Mountain Name
        </Text>

        <TextInput
          style={styles.input}
          value={values.name}
          onChangeText={text =>
            changeHandler('name', text)
          }
          placeholder="e.g. Rila"
          placeholderTextColor="#9AA3A8"
        />

        {/* DESCRIPTION */}

        <Text style={styles.label}>
          Description
        </Text>

        <TextInput
          style={[
            styles.input,
            styles.textArea,
          ]}
          value={values.description}
          onChangeText={text =>
            changeHandler('description', text)
          }
          placeholder="Describe the mountain..."
          placeholderTextColor="#9AA3A8"
          multiline
          textAlignVertical="top"
        />

        {/* LOCATION */}

        <Text style={styles.sectionTitle}>
          Location
        </Text>

        <Text style={styles.sectionSubtitle}>
          Search for a place or choose a location on the map.
        </Text>

        <View style={styles.locationSection}>

          {/* SEARCH */}

          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>
              🔍
            </Text>

            <TextInput
              style={styles.searchInput}
              value={values.location}
              onChangeText={text =>
                changeHandler('location', text)
              }
              placeholder="Search for a mountain or place"
              placeholderTextColor="#9AA3A8"
            />
          </View>

          {/* CURRENT LOCATION */}

          <TouchableOpacity
            style={styles.currentLocationButton}
            onPress={useCurrentLocationHandler}
            activeOpacity={0.75}
          >
            <Text style={styles.currentLocationIcon}>
              📍
            </Text>

            <Text style={styles.currentLocationText}>
              Use Current Location
            </Text>
          </TouchableOpacity>

        </View>

        {/* MAP */}

        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: coordinates.latitude,
              longitude: coordinates.longitude,
              latitudeDelta: 0.15,
              longitudeDelta: 0.15,
            }}
            region={{
              latitude: coordinates.latitude,
              longitude: coordinates.longitude,
              latitudeDelta: 0.15,
              longitudeDelta: 0.15,
            }}
            onPress={mapPressHandler}
          >
            <Marker
              coordinate={coordinates}
              title={
                values.location ||
                'Selected location'
              }
            />
          </MapView>

          <View style={styles.mapHint}>
            <Text style={styles.mapHintText}>
              Tap on the map to select a location
            </Text>
          </View>
        </View>

        {/* ALTITUDE */}

        <Text style={styles.label}>
          Altitude (m)
        </Text>

        <TextInput
          style={styles.input}
          value={values.altitude}
          onChangeText={text =>
            changeHandler('altitude', text)
          }
          placeholder="e.g. 2925"
          placeholderTextColor="#9AA3A8"
          keyboardType="numeric"
        />

        {/* DIFFICULTY */}

        <Text style={styles.label}>
          Difficulty
        </Text>

        <View style={styles.difficultyRow}>
          {['Easy', 'Medium', 'Hard'].map(level => (
            <TouchableOpacity
              key={level}
              style={[
                styles.difficultyButton,
                values.difficulty === level &&
                  styles.difficultyButtonActive,
              ]}
              onPress={() =>
                changeHandler(
                  'difficulty',
                  level
                )
              }
              activeOpacity={0.75}
            >
              <Text
                style={[
                  styles.difficultyText,
                  values.difficulty === level &&
                    styles.difficultyTextActive,
                ]}
              >
                {level}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* CREATE */}

        <TouchableOpacity
          style={styles.createButton}
          onPress={submitHandler}
          activeOpacity={0.8}
        >
          <Text style={styles.createButtonText}>
            Create Mountain
          </Text>
        </TouchableOpacity>

      </View>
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
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#26343A',
    marginTop: 10,
  },

  subtitle: {
    fontSize: 14,
    color: '#71818A',
    marginTop: 6,
    marginBottom: 25,
    lineHeight: 20,
  },

  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#DDE5E8',
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#35434A',
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D7E1E5',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#26343A',
    backgroundColor: '#FAFCFC',
  },

  textArea: {
    height: 110,
    paddingTop: 13,
  },

  /* PHOTO */

  photoArea: {
    height: 190,
    borderWidth: 1.5,
    borderColor: '#B8CBD2',
    borderStyle: 'dashed',
    borderRadius: 16,
    backgroundColor: '#F6FAFB',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },

  photoIcon: {
    fontSize: 40,
    marginBottom: 7,
  },

  photoTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#26343A',
  },

  photoSubtitle: {
    fontSize: 12,
    color: '#71818A',
    marginTop: 5,
    textAlign: 'center',
  },

  photoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#E6F0F3',
    marginTop: 15,
  },

  photoButtonIcon: {
    fontSize: 16,
    marginRight: 6,
  },

  photoButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#477D91',
  },

  /* LOCATION */

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#26343A',
    marginTop: 25,
    marginBottom: 5,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#71818A',
    marginBottom: 10,
    lineHeight: 18,
  },

  locationSection: {
    width: '100%',
  },

  searchContainer: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4E0E4',
    borderRadius: 13,
    backgroundColor: '#FAFCFC',
    paddingHorizontal: 13,
  },

  searchIcon: {
    fontSize: 17,
    marginRight: 9,
    opacity: 0.7,
  },

  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 14,
    color: '#26343A',
    paddingVertical: 0,
  },

  currentLocationButton: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D5E2E6',
    backgroundColor: '#F3F8FA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 9,
  },

  currentLocationIcon: {
    fontSize: 16,
    marginRight: 7,
  },

  currentLocationText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#477D91',
  },

  /* MAP */

  mapContainer: {
    height: 230,
    borderRadius: 15,
    overflow: 'hidden',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#D7E1E5',
    position: 'relative',
  },

  map: {
    flex: 1,
  },

  mapHint: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: 9,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },

  mapHintText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#59666C',
  },

  /* DIFFICULTY */

  difficultyRow: {
    flexDirection: 'row',
    gap: 10,
  },

  difficultyButton: {
    flex: 1,
    height: 45,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D7E1E5',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FAFCFC',
  },

  difficultyButtonActive: {
    backgroundColor: '#477D91',
    borderColor: '#477D91',
  },

  difficultyText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#59666C',
  },

  difficultyTextActive: {
    color: '#FFFFFF',
  },

  /* CREATE */

  createButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#477D91',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },

  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
