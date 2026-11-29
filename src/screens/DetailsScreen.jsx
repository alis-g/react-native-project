
import { View, Text, Image, ScrollView, StyleSheet, } from 'react-native';
export default function MountainDetailsScreen() {
    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.hero}>
                <Image
                    source={{
                        uri: 'https://images.unsplash.com/photo-1634581381301-85a43be2da82?auto=format&fit=crop&w=1200&q=80',
                    }}
                    style={styles.image}
                />

                <View style={styles.overlay} />

                <View style={styles.favoriteButton}>
                    <Text style={styles.favoriteIcon}>♡</Text>
                </View>

                <View style={styles.heroContent}>
                    <Text style={styles.title}>
                        Rila
                    </Text>

                    <View style={styles.locationRow}>
                        <Text style={styles.locationIcon}>●</Text>

                        <Text style={styles.location}>
                            Rila, Bulgaria
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.content}>
                <Text style={styles.sectionTitle}>
                    Mountain details
                </Text>

                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        <Text style={styles.statLabel}>
                            DIFFICULTY
                        </Text>

                        <Text style={styles.difficulty}>
                            Hard
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statLabel}>
                            ELEVATION
                        </Text>

                        <Text style={styles.statValue}>
                            2,925 m
                        </Text>
                    </View>
                </View>

                <Text style={styles.aboutTitle}>
                    About
                </Text>

                <Text style={styles.description}>
                    Rila is one of the most impressive mountain
                    ranges in Bulgaria, known for its dramatic
                    peaks, alpine lakes and beautiful landscapes.
                    It is home to some of the highest peaks in
                    the Balkans.
                </Text>

                <View style={styles.commentsHeader}>
                    <Text style={styles.commentsTitle}>
                        Comments
                    </Text>

                    <Text style={styles.commentsCount}>
                        3
                    </Text>
                </View>

                <View style={styles.commentCard}>
                    <View style={styles.commentTop}>
                        <Text style={styles.commentName}>
                            Alex
                        </Text>

                        <Text style={styles.commentDate}>
                            2 days ago
                        </Text>
                    </View>

                    <Text style={styles.commentText}>
                        Amazing mountain and incredible views.
                    </Text>
                </View>

                <View style={styles.commentCard}>
                    <View style={styles.commentTop}>
                        <Text style={styles.commentName}>
                            Maria
                        </Text>

                        <Text style={styles.commentDate}>
                            1 week ago
                        </Text>
                    </View>

                    <Text style={styles.commentText}>
                        The landscape around the lakes is beautiful.
                    </Text>
                </View>

                <View style={styles.commentCard}>
                    <View style={styles.commentTop}>
                        <Text style={styles.commentName}>
                            Daniel
                        </Text>

                        <Text style={styles.commentDate}>
                            2 weeks ago
                        </Text>
                    </View>

                    <Text style={styles.commentText}>
                        Definitely worth visiting. One of my
                        favorite mountains so far.
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F7FC',
    },

    hero: {
        height: 330,
        position: 'relative',
    },

    image: {
        width: '100%',
        height: '100%',
    },

    overlay: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        backgroundColor: 'rgba(10, 35, 55, 0.32)',
    },

    favoriteButton: {
        position: 'absolute',
        top: 20,
        right: 20,
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    favoriteIcon: {
        fontSize: 28,
        color: '#39709F',
        lineHeight: 31,
    },

    heroContent: {
        position: 'absolute',
        left: 20,
        right: 20,
        bottom: 28,
    },

    title: {
        fontSize: 40,
        fontWeight: '900',
        color: '#FFFFFF',
        marginBottom: 8,
    },

    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    locationIcon: {
        fontSize: 9,
        color: '#FFFFFF',
        marginRight: 7,
    },

    location: {
        fontSize: 14,
        color: '#FFFFFF',
    },

    content: {
        padding: 20,
        paddingBottom: 40,
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 14,
    },

    statsContainer: {
        flexDirection: 'row',
        gap: 12,
    },

    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#DCE7F1',
        padding: 18,
    },

    statLabel: {
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1,
        color: '#8B9AAF',
        marginBottom: 9,
    },

    difficulty: {
        fontSize: 25,
        fontWeight: '900',
        color: '#39709F',
    },

    statValue: {
        fontSize: 23,
        fontWeight: '900',
        color: '#183B5B',
    },

    aboutTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#183B5B',
        marginTop: 28,
        marginBottom: 10,
    },

    description: {
        fontSize: 15,
        lineHeight: 24,
        color: '#71859A',
    },

    commentsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 30,
        marginBottom: 14,
    },

    commentsTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#183B5B',
    },

    commentsCount: {
        marginLeft: 9,
        minWidth: 28,
        height: 28,
        paddingHorizontal: 8,
        borderRadius: 14,
        backgroundColor: '#DCEBFA',
        color: '#39709F',
        fontSize: 12,
        fontWeight: '800',
        textAlign: 'center',
        textAlignVertical: 'center',
    },

    commentCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#DCE7F1',
        padding: 16,
        marginBottom: 12,
    },

    commentTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },

    commentName: {
        fontSize: 15,
        fontWeight: '800',
        color: '#183B5B',
    },

    commentDate: {
        fontSize: 12,
        color: '#9AA9B8',
    },

    commentText: {
        fontSize: 14,
        lineHeight: 21,
        color: '#71859A',
    },
});