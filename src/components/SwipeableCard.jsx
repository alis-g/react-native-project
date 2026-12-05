import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Animated,
    PanResponder,
} from 'react-native';

import { useRef, useState } from 'react';

import Ionicons from '@react-native-vector-icons/ionicons';

function SwipeAction({
    icon,
    label,
    color,
    onPress,
}) {
    return (
        <Pressable
            style={[
                styles.action,
                {
                    backgroundColor: color,
                },
            ]}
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
    );
}

export default function SwipeableCard({
    children,
    isOwner,
    isFavorite = false,
    onEdit,
    onDelete,
    onFavorite,
}) {
    const translateX = useRef(
        new Animated.Value(0)
    ).current;

    const currentX = useRef(0);
    const gestureStartX = useRef(0);

    const [cardHeight, setCardHeight] = useState(0);

    const ACTION_WIDTH = isOwner ? 158 : 83;

    const animateTo = value => {
        currentX.current = value;

        Animated.spring(translateX, {
            toValue: value,
            useNativeDriver: true,
            tension: 80,
            friction: 10,
        }).start();
    };

    const open = () => {
        animateTo(-ACTION_WIDTH);
    };

    const close = () => {
        animateTo(0);
    };

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => false,

            onMoveShouldSetPanResponder: (
                _event,
                gesture
            ) => {
                const horizontal =
                    Math.abs(gesture.dx) >
                    Math.abs(gesture.dy);

                if (!horizontal) {
                    return false;
                }

                if (currentX.current === 0) {
                    return gesture.dx < -10;
                }

                if (
                    currentX.current ===
                    -ACTION_WIDTH
                ) {
                    return gesture.dx > 10;
                }

                return true;
            },

            onPanResponderGrant: () => {
                gestureStartX.current =
                    currentX.current;
            },

            onPanResponderMove: (
                _event,
                gesture
            ) => {
                let nextX =
                    gestureStartX.current +
                    gesture.dx;

                nextX = Math.min(nextX, 0);
                nextX = Math.max(
                    nextX,
                    -ACTION_WIDTH
                );

                translateX.setValue(nextX);
            },

            onPanResponderRelease: (
                _event,
                gesture
            ) => {
                const startX =
                    gestureStartX.current;

                const finalX =
                    startX + gesture.dx;

                if (startX === 0) {
                    if (gesture.dx < -50) {
                        open();
                    } else {
                        close();
                    }

                    return;
                }

                if (startX === -ACTION_WIDTH) {
                    if (gesture.dx > 50) {
                        close();
                    } else {
                        open();
                    }

                    return;
                }

                if (
                    finalX <
                    -(ACTION_WIDTH / 2)
                ) {
                    open();
                } else {
                    close();
                }
            },

            onPanResponderTerminate: () => {
                if (
                    currentX.current <
                    -(ACTION_WIDTH / 2)
                ) {
                    open();
                } else {
                    close();
                }
            },
        })
    ).current;

    return (
        <View
            style={[
                styles.wrapper,
                {
                    height:
                        cardHeight > 0
                            ? cardHeight
                            : undefined,
                },
            ]}
        >
            {cardHeight > 0 && (
                <View
                    style={[
                        styles.actions,
                        {
                            width: ACTION_WIDTH,
                            height: cardHeight,
                        },
                    ]}
                >
                    {isOwner ? (
                        <>
                            <SwipeAction
                                icon="create-outline"
                                label="Edit"
                                color="#477D91"
                                onPress={() => {
                                    close();
                                    onEdit?.();
                                }}
                            />

                            <SwipeAction
                                icon="trash-outline"
                                label="Delete"
                                color="#D9534F"
                                onPress={() => {
                                    close();
                                    onDelete?.();
                                }}
                            />
                        </>
                    ) : (
                        <SwipeAction
                            icon={
                                isFavorite
                                    ? 'heart'
                                    : 'heart-outline'
                            }
                            label={
                                isFavorite
                                    ? 'Remove'
                                    : 'Favorite'
                            }
                            color={
                                isFavorite
                                    ? '#7B4B94'
                                    : '#E56B6F'
                            }
                            onPress={() => {
                                close();
                                onFavorite?.();
                            }}
                        />
                    )}
                </View>
            )}

            <Animated.View
                onLayout={event => {
                    const height =
                        event.nativeEvent.layout.height;

                    if (height !== cardHeight) {
                        setCardHeight(height);
                    }
                }}
                style={[
                    styles.card,
                    {
                        transform: [
                            {
                                translateX,
                            },
                        ],
                    },
                ]}
                {...panResponder.panHandlers}
            >
                {children}
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'relative',
        marginBottom: 18,
        borderRadius: 20,
        overflow: 'hidden',
    },

    card: {
        width: '100%',
        zIndex: 2,
    },

    actions: {
        position: 'absolute',
        right: 0,
        top: 0,

        flexDirection: 'row',

        alignItems: 'stretch',
        justifyContent: 'flex-end',

        zIndex: 1,

        borderRadius: 20,
        overflow: 'hidden',
    },

    action: {
        flex: 1,

        justifyContent: 'center',
        alignItems: 'center',

        borderRadius: 16,
    },

    actionLabel: {
        marginTop: 6,
        fontSize: 11,
        fontWeight: '700',
        color: '#FFFFFF',
    },
});