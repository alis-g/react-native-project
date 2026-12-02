import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';

export default function MyFavoritesScreen({ navigation }) {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>
                        Favorites
                    </Text>

                    <Text style={styles.subtitle}>
                        Your favorite mountains
                    </Text>
                </View>

                <View style={styles.headerIcon}>
                    <Ionicons
                        name="heart"
                        size={24}
                        color="#477D91"
                    />
                </View>
            </View>

            <Text style={styles.sectionTitle}>
                Favorite Mountains
            </Text>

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
        marginBottom: 30,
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

    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#E6F0F3',
        justifyContent: 'center',
        alignItems: 'center',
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