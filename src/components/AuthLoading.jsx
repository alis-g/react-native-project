import {
    ActivityIndicator,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function AuthLoading() {
    return (
        <View style={styles.container}>
            <View style={styles.icon}>
                <Text style={styles.iconText}>⛰</Text>
            </View>

            <Text style={styles.title}>
                Beyond All
            </Text>

            <ActivityIndicator
                size="small"
                style={styles.loader}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F5F7',
        alignItems: 'center',
        justifyContent: 'center',
    },

    icon: {
        width: 76,
        height: 76,
        borderRadius: 22,
        backgroundColor: '#477D91',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 18,
    },

    iconText: {
        fontSize: 38,
    },

    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#35434A',
    },

    loader: {
        marginTop: 18,
    },
});