import {
    StyleSheet,
    Text,
    Pressable,
} from 'react-native';

export default function PrimaryButton({
    title,
    onPress,
    disabled = false,
}) {
    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            style={[
                styles.button,
                disabled && styles.buttonDisabled,
            ]}
        >
            <Text style={styles.text}>
                {title}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 55,
        borderRadius: 14,
        backgroundColor: '#39709F',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 4,

        shadowColor: '#183B5B',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.12,
        shadowRadius: 6,
        elevation: 3,
    },

    buttonDisabled: {
        opacity: 0.6,
    },

    text: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '700',
    },
});