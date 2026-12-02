import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

export default function MyMountainsScreen({ navigation }) {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}

            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>
                        My Mountains
                    </Text>

                    <Text style={styles.subtitle}>
                        Your saved mountain places
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate('AddHike')}
                    activeOpacity={0.8}
                >
                    <Ionicons
                        name="add"
                        size={27}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>
            </View>

            {/* Stats */}

            <View style={styles.statsContainer}>

                <View style={styles.stat}>
                    <Text style={styles.statNumber}>
                        12
                    </Text>

                    <Text style={styles.statText}>
                        Saved
                    </Text>
                </View>

                <View style={styles.stat}>
                    <Text style={styles.statNumber}>
                        8
                    </Text>

                    <Text style={styles.statText}>
                        Visited
                    </Text>
                </View>

                <View style={styles.stat}>
                    <Text style={styles.statNumber}>
                        2,925
                    </Text>

                    <Text style={styles.statText}>
                        Highest (m)
                    </Text>
                </View>

            </View>

            <Text style={styles.sectionTitle}>
                Saved Mountains
            </Text>

            {/* Mountain 1 */}

            <TouchableOpacity
                style={styles.mountainCard}
                activeOpacity={0.8}
            >
                <View style={styles.iconContainer}>
                    <Ionicons
                        name="heart"
                        size={24}
                        color="#477D91"
                    />
                </View>

                <View style={styles.mountainInfo}>
                    <Text style={styles.mountainTitle}>
                        Rila
                    </Text>

                    <Text style={styles.mountainLocation}>
                        📍 Rila, Bulgaria
                    </Text>

                    <View style={styles.details}>
                        <Text style={styles.detail}>
                            ⛰️ 2,925 m
                        </Text>

                        <Text style={styles.detail}>
                            Hard
                        </Text>
                    </View>
                </View>

                <Ionicons
                    name="chevron-forward"
                    size={21}
                    color="#9AA3A8"
                />
            </TouchableOpacity>

            {/* Mountain 2 */}

            <TouchableOpacity
                style={styles.mountainCard}
                activeOpacity={0.8}
            >
                <View style={styles.iconContainer}>
                    <Ionicons
                        name="heart"
                        size={24}
                        color="#477D91"
                    />
                </View>

                <View style={styles.mountainInfo}>
                    <Text style={styles.mountainTitle}>
                        Vitosha
                    </Text>

                    <Text style={styles.mountainLocation}>
                        📍 Vitosha, Bulgaria
                    </Text>

                    <View style={styles.details}>
                        <Text style={styles.detail}>
                            ⛰️ 2,290 m
                        </Text>

                        <Text style={styles.detail}>
                            Medium
                        </Text>
                    </View>
                </View>

                <Ionicons
                    name="chevron-forward"
                    size={21}
                    color="#9AA3A8"
                />
            </TouchableOpacity>

            {/* Mountain 3 */}

            <TouchableOpacity
                style={styles.mountainCard}
                activeOpacity={0.8}
            >
                <View style={styles.iconContainer}>
                    <Ionicons
                        name="heart"
                        size={24}
                        color="#477D91"
                    />
                </View>

                <View style={styles.mountainInfo}>
                    <Text style={styles.mountainTitle}>
                        Pirin
                    </Text>

                    <Text style={styles.mountainLocation}>
                        📍 Pirin, Bulgaria
                    </Text>

                    <View style={styles.details}>
                        <Text style={styles.detail}>
                            ⛰️ 2,914 m
                        </Text>

                        <Text style={styles.detail}>
                            Hard
                        </Text>
                    </View>
                </View>

                <Ionicons
                    name="chevron-forward"
                    size={21}
                    color="#9AA3A8"
                />
            </TouchableOpacity>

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
        paddingTop: 25,
        paddingBottom: 40,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },

    title: {
        fontSize: 30,
        fontWeight: '800',
        color: '#26343A',
    },

    subtitle: {
        fontSize: 14,
        color: '#71818A',
        marginTop: 5,
    },

    addButton: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#477D91',
        justifyContent: 'center',
        alignItems: 'center',
    },

    statsContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 30,
    },

    stat: {
        flex: 1,
        height: 92,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DDE5E8',
        alignItems: 'center',
        justifyContent: 'center',
    },

    statNumber: {
        fontSize: 21,
        fontWeight: '800',
        color: '#477D91',
    },

    statText: {
        fontSize: 11,
        color: '#71818A',
        marginTop: 5,
        textAlign: 'center',
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#26343A',
        marginBottom: 14,
    },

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

    mountainLocation: {
        color: '#71818A',
        fontSize: 12,
        marginTop: 4,
    },

    details: {
        flexDirection: 'row',
        marginTop: 8,
        gap: 14,
    },

    detail: {
        color: '#59666C',
        fontSize: 12,
    },
});