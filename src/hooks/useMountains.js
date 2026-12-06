import { useCallback, useEffect, useState } from 'react';
import { mountainsApi } from '../api';

export default function useMountains() {
    const [mountains, setMountains] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const loadMountains = useCallback(async (showLoading = true) => {
        try {
            if (showLoading) {
                setLoading(true);
            }

            const data = await mountainsApi.getAll();

            setMountains(data);
        } catch (error) {
            console.log(
                'MOUNTAINS ERROR:',
                error?.response?.data || error?.message
            );
        } finally {
            if (showLoading) {
                setLoading(false);
            }
        }
    }, []);

    useEffect(() => {
        loadMountains();
    }, [loadMountains]);

    const refresh = async () => {
        setRefreshing(true);

        await loadMountains(false);

        setRefreshing(false);
    };

    const removeMountain = (mountainId) => {
        setMountains(current =>
            current.filter(
                mountain => mountain.id !== mountainId
            )
        );
    };

    return {
        mountains,
        loading,
        refreshing,
        refresh,
        loadMountains,
        removeMountain,
    };
}