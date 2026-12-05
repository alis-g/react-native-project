import { useCallback, useState } from 'react';
import { ScrollView, RefreshControl } from 'react-native';

export default function RefreshableScrollView({
    children,
    onRefresh,
    ...props
}) {
    const [refreshing, setRefreshing] = useState(false);

    const handleRefresh = useCallback(async () => {
        setRefreshing(true);

        try {
            await onRefresh?.();
        } finally {
            setRefreshing(false);
        }
    }, [onRefresh]);

    return (
        <ScrollView
            {...props}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={handleRefresh}
                />
            }
        >
            {children}
        </ScrollView>
    );
}