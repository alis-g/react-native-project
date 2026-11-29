
import {  View, Text, StyleSheet, ScrollView, } from 'react-native';

export default function InfoScreen() {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <Text style={styles.title}>About AboveAll</Text>

            <Text style={styles.description}>
                AboveAll is your companion for discovering mountains
                around the world. Explore remarkable peaks, discover
                new places and find your next adventure.
            </Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>🏔️ Discover Mountains</Text>

                <Text style={styles.cardText}>
                    Explore mountains from around the world and
                    discover useful information about their location,
                    difficulty and surroundings.
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>📍 Explore Locations</Text>

                <Text style={styles.cardText}>
                    Find mountains on the map and discover where
                    your next adventure could take you.
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>🥾 Choose Your Challenge</Text>

                <Text style={styles.cardText}>
                    Check the difficulty of each mountain and choose
                    a challenge that matches your experience.
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>🌎 Explore the World</Text>

                <Text style={styles.cardText}>
                    From the Himalayas to the Alps and beyond,
                    discover some of the world's most impressive
                    mountain landscapes.
                </Text>
            </View>

            <View style={styles.tipCard}>
                <Text style={styles.tipTitle}>💡 Mountain Tip</Text>

                <Text style={styles.tipText}>
                    Always check the weather conditions before heading
                    into the mountains and make sure you have suitable
                    clothing, water and equipment.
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
        marginBottom: 15,
    },

    description: {
        fontSize: 15,
        lineHeight: 23,
        color: '#71859A',
        marginBottom: 25,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 18,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#DCE7F1',
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#183B5B',
        marginBottom: 8,
    },

    cardText: {
        fontSize: 14,
        lineHeight: 21,
        color: '#71859A',
    },

    tipCard: {
        backgroundColor: '#E5F0FA',
        borderRadius: 18,
        padding: 18,
        marginTop: 5,
        borderWidth: 1,
        borderColor: '#D5E2EE',
    },

    tipTitle: {
        fontSize: 18,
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