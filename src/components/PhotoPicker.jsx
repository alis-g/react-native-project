import {
    Alert,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';

export default function PhotoPicker({
    uri,
    onChange,
}) {
    const processImage = async (imageUri) => {
        try {
            const result =
                await ImageManipulator.manipulateAsync(
                    imageUri,
                    [
                        {
                            resize: {
                                width: 1200,
                            },
                        },
                    ],
                    {
                        compress: 0.7,
                        format:
                            ImageManipulator.SaveFormat.JPEG,
                    }
                );

            return result.uri;
        } catch (error) {
            console.error(
                'Image processing error:',
                error
            );

            return imageUri;
        }
    };

    const chooseFromGallery = async () => {
        const permissionResult =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissionResult.granted) {
            Alert.alert(
                'Permission required',
                'Permission to access your gallery is required.'
            );
            return;
        }

        const result =
            await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                quality: 1,
            });

        if (result.canceled) {
            return;
        }

        const selectedUri =
            result.assets?.[0]?.uri;

        if (selectedUri) {
            const processedUri =
                await processImage(selectedUri);

            onChange(processedUri);
        }
    };

    const takePhoto = async () => {
        const permissionResult =
            await ImagePicker.requestCameraPermissionsAsync();

        if (!permissionResult.granted) {
            Alert.alert(
                'Permission required',
                'Permission to access the camera is required.'
            );
            return;
        }

        const result =
            await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                quality: 1,
            });

        if (result.canceled) {
            return;
        }

        const selectedUri =
            result.assets?.[0]?.uri;

        if (selectedUri) {
            const processedUri =
                await processImage(selectedUri);

            onChange(processedUri);
        }
    };

    const showPhotoOptions = () => {
        Alert.alert(
            'Add Mountain Photo',
            'Choose how you want to add the photo.',
            [
                {
                    text: 'Take Photo',
                    onPress: takePhoto,
                },
                {
                    text: 'Choose from Gallery',
                    onPress: chooseFromGallery,
                },
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>
                Mountain Photo
            </Text>

            <View style={styles.photoArea}>
                {uri ? (
                    <>
                        <Image
                            source={{ uri }}
                            style={styles.image}
                        />

                        <TouchableOpacity
                            style={styles.changeButton}
                            onPress={showPhotoOptions}
                            activeOpacity={0.8}
                        >
                            <Text
                                style={
                                    styles.changeButtonText
                                }
                            >
                                Change Photo
                            </Text>
                        </TouchableOpacity>
                    </>
                ) : (
                    <>
                        <Text
                            style={styles.photoIcon}
                        >
                            🏔️
                        </Text>

                        <Text
                            style={styles.photoTitle}
                        >
                            Add a mountain photo
                        </Text>

                        <Text
                            style={
                                styles.photoSubtitle
                            }
                        >
                            Choose a photo or take
                            one with your camera
                        </Text>

                        <View
                            style={
                                styles.buttonsRow
                            }
                        >
                            <TouchableOpacity
                                style={
                                    styles.photoButton
                                }
                                onPress={
                                    chooseFromGallery
                                }
                                activeOpacity={0.75}
                            >
                                <Text
                                    style={
                                        styles.photoButtonIcon
                                    }
                                >
                                    🖼️
                                </Text>

                                <Text
                                    style={
                                        styles.photoButtonText
                                    }
                                >
                                    Gallery
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={
                                    styles.photoButton
                                }
                                onPress={takePhoto}
                                activeOpacity={0.75}
                            >
                                <Text
                                    style={
                                        styles.photoButtonIcon
                                    }
                                >
                                    📷
                                </Text>

                                <Text
                                    style={
                                        styles.photoButtonText
                                    }
                                >
                                    Camera
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 5,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
        color: '#35434A',
        marginBottom: 8,
    },
    photoArea: {
        height: 190,
        borderWidth: 1.5,
        borderColor: '#B8CBD2',
        borderStyle: 'dashed',
        borderRadius: 16,
        backgroundColor: '#F6FAFB',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    photoIcon: {
        fontSize: 40,
        marginBottom: 7,
    },
    photoTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#26343A',
    },
    photoSubtitle: {
        fontSize: 12,
        color: '#71818A',
        marginTop: 5,
        textAlign: 'center',
        paddingHorizontal: 15,
    },
    buttonsRow: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 15,
    },
    photoButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#E6F0F3',
    },
    photoButtonIcon: {
        fontSize: 16,
        marginRight: 6,
    },
    photoButtonText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#477D91',
    },
    changeButton: {
        position: 'absolute',
        bottom: 10,
        right: 10,
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 10,
    },
    changeButtonText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
});