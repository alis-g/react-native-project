import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import useAuth from '../contexts/auth-context/useAuth';


export default function ProfileScreen({ navigation }) {
    const { logout, userName } = useAuth()
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <Text style={styles.title}>Profile</Text>

            <View style={styles.profileCard}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>A</Text>
                </View>

                <View style={styles.profileInfo}>
                    <Text style={styles.name}>{userName}</Text>

                    <Text style={styles.email}>
                        alex@example.com
                    </Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>
                My activity
            </Text>

            <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>12</Text>
                    <Text style={styles.statLabel}>Favorites</Text>
                </View>

                <TouchableOpacity
                    style={styles.statCard}
                    onPress={() => navigation.navigate('MyMountains')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.statNumber}>8</Text>
                    <Text style={styles.statLabel}>My mountains</Text>
                </TouchableOpacity>
                <View style={styles.statCard}>
                    <Text style={styles.statNumber}>5</Text>
                    <Text style={styles.statLabel}>Comments</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>
                Account
            </Text>

            <View style={styles.menuCard}>
                <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("MyFavorites")}>
                    <View style={styles.menuIcon}>
                        <Text>♡</Text>
                    </View>

                    <View style={styles.menuTextContainer}>
                        <Text style={styles.menuTitle}>
                            Favorite mountains
                        </Text>

                        <Text style={styles.menuSubtitle}>
                            Mountains you saved
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>

                <View style={styles.divider} />

                <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate("Info")}>
                    <View style={styles.menuIcon}>
                        <Text>ⓘ</Text>
                    </View>

                    <View style={styles.menuTextContainer}>
                        <Text style={styles.menuTitle}>
                            Information
                        </Text>

                        <Text style={styles.menuSubtitle}>
                            About us
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>

                <View style={styles.divider} />

                <TouchableOpacity style={styles.menuItem} onPress={logout}>
                    <View style={styles.menuIcon}>
                        <Text>↪</Text>
                    </View>

                    <View style={styles.menuTextContainer}>
                        <Text style={styles.menuTitle}>
                            Logout
                        </Text>

                        <Text style={styles.menuSubtitle}>
                            Logout from your account
                        </Text>
                    </View>

                    <Text style={styles.arrow}>›</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.tipCard}>
                <Text style={styles.tipTitle}>
                    🏔️ Keep exploring
                </Text>

                <Text style={styles.tipText}>
                    Discover new mountains, save your favorites
                    and find your next adventure with AboveAll.
                </Text>
            </View>

            <Text style={styles.version}>
                AboveAll • Version 1.0
            </Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F7FC',
    },

    content: {
        padding: 20,
        paddingTop: 25,
        paddingBottom: 35,
    },

    title: {
        fontSize: 30,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 20,
    },

    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#DCE7F1',
        marginBottom: 28,
    },

    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#DCEBFA',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },

    avatarText: {
        fontSize: 26,
        fontWeight: '800',
        color: '#39709F',
    },

    profileInfo: {
        flex: 1,
    },

    name: {
        fontSize: 21,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 4,
    },

    email: {
        fontSize: 13,
        color: '#71859A',
    },

    sectionTitle: {
        fontSize: 21,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 14,
    },

    statsContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 28,
    },

    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        paddingVertical: 17,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#DCE7F1',
    },

    statNumber: {
        fontSize: 23,
        fontWeight: '900',
        color: '#39709F',
        marginBottom: 4,
    },

    statLabel: {
        fontSize: 12,
        color: '#71859A',
    },

    menuCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#DCE7F1',
        marginBottom: 22,
        overflow: 'hidden',
    },

    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },

    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#E5F0FA',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 13,
    },

    menuIconText: {
        fontSize: 20,
        color: '#39709F',
    },

    menuTextContainer: {
        flex: 1,
    },

    menuTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#183B5B',
        marginBottom: 3,
    },

    menuSubtitle: {
        fontSize: 12,
        color: '#8B9AAF',
    },

    arrow: {
        fontSize: 26,
        color: '#9AA9B8',
        marginLeft: 10,
    },

    divider: {
        height: 1,
        backgroundColor: '#E8EFF5',
        marginLeft: 69,
    },

    tipCard: {
        backgroundColor: '#E5F0FA',
        borderRadius: 18,
        padding: 18,
        borderWidth: 1,
        borderColor: '#D5E2EE',
    },

    tipTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#39709F',
        marginBottom: 8,
    },

    tipText: {
        fontSize: 14,
        lineHeight: 21,
        color: '#52708A',
    },

    version: {
        textAlign: 'center',
        color: '#8B9AAF',
        fontSize: 12,
        marginTop: 25,
    },
});