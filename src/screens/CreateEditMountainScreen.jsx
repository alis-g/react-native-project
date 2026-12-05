import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

import { mountainsApi } from '../api';
import { getErrorMessage } from '../utils/errorUtils';
import PhotoPicker from '../components/PhotoPicker';
import MapComponent from '../components/MapComponent';
import useAuth from '../contexts/auth-context/useAuth';

export default function CreateEditMountainScreen({ navigation, route }) {
  const isEdit = !!route?.params?.isEdit;
  const mountainId = route?.params?.mountainId;

  const { user, auth } = useAuth();

  const [image, setImage] = useState(null);

  const [values, setValues] = useState({
    name: '',
    location: '',
    description: '',
    elevation: '',
    difficulty: '',
  });

  const [coordinates, setCoordinates] = useState({
    latitude: 42.7339,
    longitude: 25.4858,
  });

  const [isLoading, setIsLoading] = useState(false);

  const changeHandler = (name, value) => {
    setValues(state => ({
      ...state,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (!isEdit || !mountainId || !auth?.access_token) {
      return;
    }

    const fetchMountain = async () => {
      try {
        const mountain = await mountainsApi.getOne(
          mountainId,
          auth.access_token
        );

        if (!mountain) {
          Alert.alert(
            'Error',
            'Mountain could not be found.'
          );
          return;
        }

        setValues({
          name: mountain.name ?? '',
          location: mountain.location ?? '',
          description: mountain.description ?? '',
          elevation: mountain.elevation?.toString() ?? '',
          difficulty: mountain.difficulty ?? '',
        });

        setImage(mountain.image_url ?? null);

        if (
          mountain.latitude != null &&
          mountain.longitude != null
        ) {
          setCoordinates({
            latitude: Number(mountain.latitude),
            longitude: Number(mountain.longitude),
          });
        }
      } catch (error) {
        console.error(
          'Failed to fetch mountain:',
          getErrorMessage(error)
        );

        Alert.alert(
          'Error',
          'Unable to load mountain information.'
        );
      }
    };

    fetchMountain();
  }, [isEdit, mountainId, auth?.access_token]);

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

    try {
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
        console.log(
          'Reverse geocoding failed:',
          error
        );
      }
    } catch (error) {
      Alert.alert(
        'Location error',
        'Unable to get your current location.'
      );
    }
  };

  const submitHandler = async () => {
    if (!user?.id || !auth?.access_token) {
      Alert.alert(
        'Authentication error',
        'You need to be logged in to save a mountain.'
      );
      return;
    }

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

    if (!values.elevation.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter the mountain elevation.'
      );
      return;
    }

    const elevation = Number(values.elevation);

    if (Number.isNaN(elevation) || elevation <= 0) {
      Alert.alert(
        'Invalid elevation',
        'Please enter a valid elevation.'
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
      elevation,
      difficulty: values.difficulty,
      image_url: image,
    };

    try {
      setIsLoading(true);

      if (isEdit) {
        await mountainsApi.update(
          mountainId,
          mountain,
          user.id,
          auth.access_token
        );
      } else {
        await mountainsApi.create(
          mountain,
          user.id,
          auth.access_token
        );
      }

      Alert.alert(
        isEdit ? 'Mountain updated' : 'Mountain created',
        isEdit
          ? 'The mountain was updated successfully.'
          : 'The mountain was created successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      console.error(
        'Failed to save mountain:',
        error?.response?.data || error
      );

      Alert.alert(
        'Save failed',
        getErrorMessage(error)
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        {isEdit ? 'Edit Mountain' : 'Add Mountain'}
      </Text>

      <Text style={styles.subtitle}>
        {isEdit
          ? 'Update the mountain information and keep the details accurate.'
          : 'Share a beautiful mountain and help others discover new places.'}
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>
          Mountain Photo
        </Text>

        <PhotoPicker
          uri={image}
          onChange={uri => setImage(uri)}
        />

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

        <Text style={styles.sectionTitle}>
          Location
        </Text>

        <Text style={styles.sectionSubtitle}>
          Search for a place or choose a location on the map.
        </Text>

        <View style={styles.locationSection}>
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

        <View style={styles.mapWrapper}>
          <MapComponent
            coordinates={coordinates}
            selectable={true}
            onLocationSelect={setCoordinates}
          />

          <View style={styles.mapHint}>
            <Text style={styles.mapHintText}>
              Tap on the map to select a location
            </Text>
          </View>
        </View>

        <Text style={styles.label}>
          elevation (m)
        </Text>

        <TextInput
          style={styles.input}
          value={values.elevation}
          onChangeText={text =>
            changeHandler('elevation', text)
          }
          placeholder="e.g. 2925"
          placeholderTextColor="#9AA3A8"
          keyboardType="numeric"
        />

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
                changeHandler('difficulty', level)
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

        <TouchableOpacity
          style={[
            styles.createButton,
            isLoading && styles.createButtonDisabled,
          ]}
          onPress={submitHandler}
          activeOpacity={0.8}
          disabled={isLoading}
        >
          <Text style={styles.createButtonText}>
            {isLoading
              ? isEdit
                ? 'Saving...'
                : 'Creating...'
              : isEdit
                ? 'Save Changes'
                : 'Create Mountain'}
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

  mapWrapper: {
    marginTop: 12,
    position: 'relative',
  },

  mapHint: {
    position: 'absolute',
    bottom: 42,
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

  createButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#477D91',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },

  createButtonDisabled: {
    opacity: 0.6,
  },

  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});