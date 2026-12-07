import { useCallback, useEffect, useState } from 'react';
import { favoritesApi } from '../api';
import useAuth from '../contexts/auth-context/useAuth';

export default function useFavorites() {
    const { user } = useAuth();

    const [favoriteIds, setFavoriteIds] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadFavorites = useCallback(async () => {
        
        if (!user?.id) {
            setFavoriteIds([]);
            setLoading(false);
            return;
        }

        try {
            const data = await favoritesApi.getAll(user.id);

            const ids = data.map(
                favorite => favorite.mountain_id
            );

            setFavoriteIds(ids);
        } catch (error) {
            console.log(
                'FAVORITES ERROR:',
                error?.response?.data ||
                error?.message
            );
        } finally {
            setLoading(false);
        }
    }, [user?.id]);

    useEffect(() => {
        loadFavorites();
    }, [loadFavorites]);

    const toggleFavorite = async mountainId => {
        if (!user?.id) {
            return;
        }

        const isFavorite =
            favoriteIds.includes(mountainId);

        try {
            if (isFavorite) {
                await favoritesApi.remove(
                    user.id,
                    mountainId
                );

                setFavoriteIds(current =>
                    current.filter(
                        id => id !== mountainId
                    )
                );
            } else {
                await favoritesApi.add(
                    user.id,
                    mountainId
                );

                setFavoriteIds(current => [
                    ...current,
                    mountainId,
                ]);
            }
        } catch (error) {
            console.log(
                'TOGGLE FAVORITE ERROR:',
                error?.response?.data ||
                error?.message
            );
        }
    };

    return {
        favoriteIds,
        loading,
        loadFavorites,
        toggleFavorite,
    };
}