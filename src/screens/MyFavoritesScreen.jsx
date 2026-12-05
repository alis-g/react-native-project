import {
    StyleSheet,
    ScrollView,
} from 'react-native';

import { useEffect, useState } from 'react';

import UserHeader from '../components/UserHeader';
import ListCard from '../components/ListCard';
import { favoritesApi, mountainsApi } from '../api';

export default function MyFavoritesScreen({ navigation }) {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        const loadFavorites = async () => {
            try {
                const favoriteRows = await favoritesApi.getAll();

                const mountains = await Promise.all(
                    favoriteRows.map(fav =>
                        mountainsApi.getOne(fav.mountain_id)
                    )
                );

                setFavorites(mountains);
            } catch (error) {
                console.log(
                    'FAVORITES ERROR:',
                    error?.response?.data || error?.message
                );
            }
        };

        loadFavorites();
    }, []);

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
                <ListCard
                    key={mountain.id}
                    mountain={mountain}
                    onPress={() =>
                        navigation.navigate('Details', {
                            mountainId: mountain.id,
                        })
                    }
                />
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