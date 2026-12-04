import { useNavigation } from '@react-navigation/native';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MountainCard({
  id,
  image_url,
  name,
  location,
  difficulty,
}) {
  const navigation = useNavigation()
  return (
    <TouchableOpacity
      key={id}
      style={styles.card}
      activeOpacity={0.9}
      onPress={() =>
        navigation.navigate('Details', {mountainId : id})
      }
    >
      <Image
        source={{ uri: image_url }}
        style={styles.mountainImage}
      />

      <View style={styles.cardContent}>
        <View style={styles.nameRow}>
          <Text style={styles.mountainName}>
            {name}
          </Text>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>●</Text>

          <Text style={styles.location}>
            {location}
          </Text>

          <View style={styles.difficultyBadge}>
            <Text style={styles.difficultyText}>
              {difficulty}
            </Text>
          </View>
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
    borderColor: '#DCE7F1',

    shadowColor: '#183B5B',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  mountainImage: {
    width: '100%',
    height: 190,
  },

  cardContent: {
    paddingHorizontal: 16,
    paddingVertical: 15,
  },

  nameRow: {
    marginBottom: 8,
  },

  mountainName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#183B5B',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  locationIcon: {
    fontSize: 9,
    color: '#4C88B5',
    marginRight: 7,
  },

  location: {
    flex: 1,
    fontSize: 13,
    color: '#71859A',
  },

  difficultyBadge: {
    backgroundColor: '#E5F0FA',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 10,
  },

  difficultyText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#39709F',
  },
});