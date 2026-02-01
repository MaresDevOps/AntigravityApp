import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export const OnboardingScreen = ({ navigation }: any) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={theme.typography.h1}>SCULPT</Text>
                <Text style={[theme.typography.body, { marginTop: 16, textAlign: 'center' }]}>
                    Esculpe tu cuerpo. Define tu futuro.
                </Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.replace('MainTabs')} // Simulating end of onboarding
                >
                    <Text style={theme.typography.button}>COMENZAR VIAJE</Text>
                </TouchableOpacity>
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
        padding: theme.spacing.l,
    },
    button: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.m,
        paddingHorizontal: theme.spacing.xl,
        borderRadius: 30,
        marginTop: theme.spacing.xl,
        width: '100%',
        alignItems: 'center',
    },
});
