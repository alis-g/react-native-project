import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function AuthFooter({
    text,
    linkText,
    onPress,
}) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>
                {text}
            </Text>

            <Pressable onPress={onPress}>
                <Text style={styles.link}>
                    {linkText}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },

    text: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.85)',
    },

    link: {
        fontSize: 14,
        fontWeight: '700',
        color: '#FFFFFF',
        marginLeft: 8,
    },
});