import {
    StyleSheet,
    ScrollView,
} from 'react-native';

import { useEffect, useState } from 'react';

import UserHeader from '../components/UserHeader';
import ListCard from '../components/ListCard';
import SwipeableCard from '../components/SwipeableCard';

import { mountainsApi } from '../api';
import useFavorites from '../hooks/useFavorites';

export default function MyFavoritesScreen({ navigation }) {
    const {
        favoriteIds,
        toggleFavorite,
    } = useFavorites();

    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const loadFavoriteMountains = async () => {
            if (!favoriteIds.length) {
                setFavorites([]);
                return;
            }

            try {
                const mountains = await Promise.all(
                    favoriteIds.map(mountainId =>
                        mountainsApi.getOne(mountainId)
                    )
                );

                setFavorites(
                    mountains.filter(Boolean)
                );
            } catch (error) {
                console.log(
                    'FAVORITE MOUNTAINS ERROR:',
                    error?.response?.data ||
                    error?.message
                );
            }
        };

        loadFavoriteMountains();
    }, [favoriteIds]);

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <UserHeader
                navigation={navigation}
                title="My Favorites"
            />

            {favorites.map(mountain => (
                <SwipeableCard
                    key={mountain.id}
                    isOwner={false}
                    isFavorite={true}
                    onFavorite={() =>
                        toggleFavorite(mountain.id)
                    }
                >
                    <ListCard
                        mountain={mountain}
                        onPress={() =>
                            navigation.navigate(
                                'Details',
                                {
                                    mountainId: mountain.id,
                                }
                            )
                        }
                    />
                </SwipeableCard>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F5F7',
    },

    content: {
        padding: 20,
        paddingBottom: 40,
    },
});