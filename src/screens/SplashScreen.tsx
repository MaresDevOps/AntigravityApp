import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export const SplashScreen = ({ navigation }: any) => {
    useEffect(() => {
        // Simular carga de sesión o recursos
        const timer = setTimeout(() => {
            navigation.replace('Login');
        }, 2500); // 2.5 segundos de carga

        return () => clearTimeout(timer);
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={theme.typography.h1}>SCULPT</Text>
                <Text style={[theme.typography.body, { marginTop: 8 }]}>Tu transformación comienza hoy</Text>
                <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 32 }} />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
