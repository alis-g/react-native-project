import { Alert } from 'react-native';
import { mountainsApi } from '../api';

export default function useMountainActions() {

    const editMountain = (navigation, mountainId) => {
        navigation.navigate('EditMountain', {
            isEdit: true,
            mountainId,
        });
    };

    const deleteMountain = (mountainId, onSuccess) => {
        Alert.alert(
            'Delete mountain',
            'Are you sure you want to delete this mountain?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await mountainsApi.remove(mountainId);

                            onSuccess?.();
                        } catch (error) {
                            console.log(
                                'DELETE ERROR:',
                                error?.response?.data ||
                                error?.message
                            );

                            Alert.alert(
                                'Delete failed',
                                'Unable to delete mountain.'
                            );
                        }
                    },
                },
            ]
        );
    };

    return {
        editMountain,
        deleteMountain,
    };
}