import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useCallback, useEffect, useState } from 'react';
import { mountainsApi } from '../api';
import MountainCard from '../components/MountainCard';
import RefreshableScrollView from '../components/RefreashbleScrollView';
import { useFocusEffect } from '@react-navigation/native';

export default function AllMountainsScreen({ navigation }) {
  const [mountains, setMountains] = useState([]);

  useFocusEffect(
  useCallback(() => {
    mountainsApi
      .getAll()
      .then(setMountains)
      .catch((error) => console.log(error));
  }, [])
);

  const refreshMountains = async () => {
    const data = await mountainsApi.getAll();
    setMountains(data);
  };

  return (
    <RefreshableScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      onRefresh={refreshMountains}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            Mountains
          </Text>

          <Text style={styles.subtitle}>
            Explore the mountains of Bulgaria
          </Text>
        </View>

        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIcon}>
            ☷
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>
          ⌕
        </Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search mountains..."
          placeholderTextColor="#8295A8"
        />
      </View>

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsTitle}>
          All mountains
        </Text>

        <Text style={styles.resultsCount}>
          {mountains.length}
        </Text>
      </View>

      {mountains.map((mountain) => (
        <MountainCard
          key={mountain.id}
          {...mountain}
        />
      ))}
    </RefreshableScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7FC',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#183B5B',
  },

  subtitle: {
    fontSize: 14,
    color: '#71859A',
    marginTop: 5,
  },

  filterButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5E2EE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterIcon: {
    fontSize: 23,
    color: '#39709F',
  },

  searchContainer: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D5E2EE',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 24,
  },

  searchIcon: {
    fontSize: 25,
    color: '#39709F',
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#183B5B',
  },

  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  resultsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#183B5B',
  },

  resultsCount: {
    minWidth: 30,
    height: 30,
    paddingHorizontal: 9,
    borderRadius: 15,
    backgroundColor: '#DCEBFA',
    color: '#39709F',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});