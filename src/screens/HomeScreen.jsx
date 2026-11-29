
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
} from 'react-native';
import RecommendedRoutes from '../components/RecommendedRoutes';
import { useEffect, useState } from 'react';
import { routesApi } from '../api';
import MapView from 'react-native-maps';
import * as Location from 'expo-location';

export default function HomeScreen({ navigation }) {
    const [routes, setRoutes] = useState([]);
    const [location, setLocation] = useState(null);

    useEffect(() => {
        routesApi.getAll()
            .then(setRoutes)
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

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.smallText}>
                        Good morning 👋
                    </Text>

                    <Text style={styles.title}>
                        Ready to explore?
                    </Text>
                </View>

                <TouchableOpacity style={styles.profileButton}>
                    <Text style={styles.profileText}>👤</Text>
                </TouchableOpacity>
            </View>

            {/* Explore */}
            <TouchableOpacity
                style={styles.startCard}
                onPress={() => navigation.navigate('MountainList')}
            >
                <View style={styles.startContent}>
                    <Text style={styles.startTitle}>
                        🏔️ Explore Mountains
                    </Text>

                    <Text style={styles.startText}>
                        Discover beautiful places around you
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

            {/* Map */}
            <View style={styles.mapCard}>
                <MapView
                    style={styles.map}
                    showsUserLocation={true}
                />
            </View>

            {/* Recommended */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    Recommended
                </Text>

                <TouchableOpacity
                    onPress={() =>
                        navigation.navigate('MountainList')
                    }
                >
                    <Text style={styles.seeAll}>
                        See all
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Routes */}
            {routes.slice(0, 3).map((route) => (
                <RecommendedRoutes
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

    /* Header */

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 55,
        marginBottom: 28,
    },

    smallText: {
        fontSize: 14,
        color: '#71818A',
    },

    title: {
        fontSize: 27,
        fontWeight: '700',
        color: '#26343A',
        marginTop: 5,
    },

    profileButton: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: '#DCE9EE',
        justifyContent: 'center',
        alignItems: 'center',
    },

    profileText: {
        fontSize: 21,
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

    /* Map */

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
});
