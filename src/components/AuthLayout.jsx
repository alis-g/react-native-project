import {
    KeyboardAvoidingView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthLayout({
    title,
    subtitle,
    children,
    footer,
}) {
    return (
        <SafeAreaView style={styles.screen}>
        <KeyboardAvoidingView
            style={styles.screen}
            behavior="height"
            
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Branding */}
                <View style={styles.brand}>
                    <View style={styles.logo}>
                        <Text style={styles.logoEmoji}>🏔️</Text>
                    </View>

                    <Text style={styles.appName}>
                        AboveAll
                    </Text>

                    <Text style={styles.tagline}>
                        Discover your next adventure
                    </Text>
                </View>

                {/* Form card */}
                <View style={styles.card}>
                    <Text style={styles.title}>
                        {title}
                    </Text>

                    <Text style={styles.subtitle}>
                        {subtitle}
                    </Text>

                    {children}
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    {footer}
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    keyboard: {
    flex: 1,
},
    screen: {
        flex: 1,
        backgroundColor: '#39709F',
    },

scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 35,
},
    brand: {
        alignItems: 'center',
        marginBottom: 28,
    },

logo: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,

    shadowColor: '#183B5B',
    shadowOffset: {
        width: 0,
        height: 5,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
},

logoEmoji: {
    fontSize: 32,
},

brand: {
    alignItems: 'center',
    marginBottom: 20,
},

    appName: {
        fontSize: 30,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: 0.3,
    },

    tagline: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.82)',
        marginTop: 5,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,

        shadowColor: '#183B5B',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.12,
        shadowRadius: 16,
        elevation: 6,
    },

    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#183B5B',
    },

    subtitle: {
        fontSize: 14,
        lineHeight: 20,
        color: '#71859A',
        marginTop: 5,
        marginBottom: 22,
    },

    footer: {
        marginTop: 24,
        alignItems: 'center',
    },
});