import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

import {
    View,
    Text,
    StyleSheet,
    Pressable,
} from 'react-native';

import Animated, {
    useAnimatedStyle,
} from 'react-native-reanimated';

import Ionicons from '@react-native-vector-icons/ionicons';

function SwipeAction({
    icon,
    label,
    color,
    onPress,
    progress,
}) {
    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                {
                    scale: progress.value,
                },
            ],
        };
    });

    return (
        <Animated.View
            style={[
                styles.action,
                {
                    backgroundColor: color,
                },
                animatedStyle,
            ]}
        >
            <Pressable
                style={styles.pressable}
                onPress={onPress}
            >
                <Ionicons
                    name={icon}
                    size={24}
                    color="#FFFFFF"
                />

                <Text style={styles.actionLabel}>
                    {label}
                </Text>
            </Pressable>
        </Animated.View>
    );
}

export default function SwipeableCard({
    children,
    onEdit,
    onDelete,
    onFavorite,
}) {
    const renderRightActions = (progress) => {
        return (
            <View style={styles.actions}>
                <SwipeAction
                    icon="create-outline"
                    label="Edit"
                    color="#477D91"
                    progress={progress}
                    onPress={onEdit}
                />

                <SwipeAction
                    icon="trash-outline"
                    label="Delete"
                    color="#D9534F"
                    progress={progress}
                    onPress={onDelete}
                />

                <SwipeAction
                    icon="heart-outline"
                    label="Favorite"
                    color="#E56B6F"
                    progress={progress}
                    onPress={onFavorite}
                />
            </View>
        );
    };

    return (
        <Swipeable
            renderRightActions={renderRightActions}
            overshootRight={false}
            friction={2}
            rightThreshold={40}
        >
            {children}
        </Swipeable>
    );
}

const styles = StyleSheet.create({
    actions: {
        flexDirection: 'row',
        alignItems: 'stretch',
        marginBottom: 18,
        gap: 8,
    },

    action: {
        width: 75,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },

    pressable: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },

    actionLabel: {
        marginTop: 6,
        fontSize: 11,
        fontWeight: '700',
        color: '#FFFFFF',
    },
});