import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function UserHeader( {navigation} ) {
    return (
        <View style={styles.header}>
            <View>
                <Text style={styles.smallText}>
                    Good morning 👋
                </Text>

                <Text style={styles.title}>
                    Ready to explore?
                </Text>
            </View>

            <TouchableOpacity style={styles.profileButton} onPress={() => navigation.navigate("Profile")}>
                <Text style={styles.profileText}>👤</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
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
})