import {
    StyleSheet,
    Text,
    TextInput,
    View,
    Pressable,
} from 'react-native';

export default function FormInput({
    label,
    icon,
    onAction,
    ...inputProps
}) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                {label}
            </Text>

            <View style={styles.inputWrapper}>
                <Pressable
                    onPress={onAction}
                    disabled={!onAction}
                >
                    <Text style={styles.icon}>
                        {icon}
                    </Text>
                </Pressable>

                <TextInput
                    style={styles.input}
                    placeholderTextColor="#8B9AAF"
                    {...inputProps}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
    },

    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#183B5B',
        marginBottom: 7,
    },

    inputWrapper: {
        height: 54,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DCE7F1',
        borderRadius: 14,
        paddingHorizontal: 14,
    },

    icon: {
        fontSize: 16,
        marginRight: 10,
    },

    input: {
        flex: 1,
        paddingVertical: 0,
        fontSize: 15,
        color: '#183B5B',
    },
});