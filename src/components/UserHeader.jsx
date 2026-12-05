import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Image,
} from "react-native";

import useAuth from "../contexts/auth-context/useAuth";

export default function UserHeader({
    title,
    subtitle,
    navigation,
}) {
    const { user, userName } = useAuth();

    const firstLetter =
        userName?.charAt(0)?.toUpperCase() || "?";

    return (
        <View style={styles.header}>
            <View>
                {subtitle && (
                    <Text style={styles.smallText}>
                        {subtitle}
                    </Text>
                )}

                <Text style={styles.title}>
                    {title}
                </Text>
            </View>

            <TouchableOpacity
                style={styles.profileButton}
                onPress={() => navigation.navigate("Profile")}
            >
                {user?.user_metadata?.avatar_url ? (
                    <Image
                        source={{
                            uri: user.user_metadata.avatar_url,
                        }}
                        style={styles.profileImage}
                    />
                ) : (
                    <Text style={styles.profileText}>
                        {firstLetter}
                    </Text>
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 55,
        marginBottom: 28,
    },

    smallText: {
        fontSize: 14,
        color: "#71818A",
        marginBottom: 4,
    },

    title: {
        fontSize: 27,
        fontWeight: "700",
        color: "#26343A",
    },

    profileButton: {
        width: 46,
        height: 46,
        borderRadius: 23,
        backgroundColor: "#DCE9EE",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
    },

    profileImage: {
        width: "100%",
        height: "100%",
    },

    profileText: {
        fontSize: 20,
        fontWeight: "700",
        color: "#526B75",
    },
});