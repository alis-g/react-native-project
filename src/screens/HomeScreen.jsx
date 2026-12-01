
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, } from 'react-native';
import RecommendedRoutes from '../components/ReccomendedMountains';
import { useEffect, useState } from 'react';
import { mountainsApi, routesApi } from '../api';
import MapView from 'react-native-maps';
import * as Location from 'expo-location';
import MapComponent from '../components/MapComponent';
import RecommendedMountains from '../components/ReccomendedMountains';
import UserHeader from '../components/UserHeader';
import useAuth from '../contexts/auth-context/useAuth';

export default function HomeScreen({ navigation }) {
    const [mountains, setMountains] = useState([]);
    const [location, setLocation] = useState(null);

    useEffect(() => {
        mountainsApi.getAll()
            .then(setMountains)
            .catch((error) =>
                Alert.alert('Error', error.message)
            );
    }, []);

    useEffect(() => {
        async function getLocation() {
            const { status } =
                await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                return;
            }

            const currentLocation =
                await Location.getCurrentPositionAsync({});

            setLocation(currentLocation);
        }

        getLocation();
    }, []);
     const {logout} = useAuth()
    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            {/* Header */}
            <UserHeader navigation={navigation}/>
            {/* Explore */}
            <TouchableOpacity
                style={styles.startCard}
                onPress={() => navigation.navigate("AddMountain")}
            >
                <View style={styles.startContent}>
                    <Text style={styles.startTitle}>
                        🏔️ Share Explored Mountains
                    </Text>

                    <Text style={styles.startText}>
                        Show others beautiful places around you
                    </Text>
                </View>

                <View style={styles.arrowContainer}>
                    <Text style={styles.arrow}>→</Text>
                </View>
            </TouchableOpacity>

            {/* Nearby */}
            <View style={styles.sectionHeader}>
                <View>
                    <Text style={styles.sectionTitle}>
                        Nearby
                    </Text>

                    <Text style={styles.sectionSubtitle}>
                        Mountains close to you
                    </Text>
                </View>

                <Text style={styles.location}>
                    📍 Near you
                </Text>
            </View>
            <MapComponent  mountains={mountains}  />

            {/* Recommended */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    Recommended
                </Text>

                <TouchableOpacity
                    onPress={() =>
                        navigation.navigate('AllMountains')
                    }
                >
                    <Text style={styles.seeAll}>
                        See all
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Routes */}
            {mountains.slice(0, 3).map((route) => (
                <RecommendedMountains
                    key={route.id}
                    {...route}
                />
            ))}

            <View style={styles.bottomSpace} />

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F5F7',
        paddingHorizontal: 20,
    },

    /* Explore card */

    startCard: {
        backgroundColor: '#477D91',
        borderRadius: 22,
        padding: 21,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },

    startContent: {
        flex: 1,
        paddingRight: 15,
    },

    startTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
    },

    startText: {
        color: '#E6F0F3',
        fontSize: 13,
        marginTop: 7,
        lineHeight: 19,
    },

    arrowContainer: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: '#5D8FA1',
        justifyContent: 'center',
        alignItems: 'center',
    },

    arrow: {
        color: '#FFFFFF',
        fontSize: 25,
    },

    /* Sections */

    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 13,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#26343A',
    },

    sectionSubtitle: {
        color: '#71818A',
        marginTop: 4,
        fontSize: 13,
    },

    location: {
        color: '#477D91',
        fontSize: 13,
        fontWeight: '600',
    },

    seeAll: {
        color: '#477D91',
        fontSize: 14,
        fontWeight: '600',
    },



});
