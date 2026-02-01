import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { theme } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export const LoginScreen = ({ navigation }: any) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = () => {
        // Simulación de login
        if (email && password) {
            navigation.replace('MainTabs');
        } else {
            // Demo: permitir entrar directo si están vacíos para pruebas rápidas, 
            // o mostrar alerta. Por ahora, navegamos para facilitar prueba.
            navigation.replace('MainTabs');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={[theme.typography.h1, { marginBottom: 32 }]}>Bienvenido</Text>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="usuario@antigraviti.com"
                        placeholderTextColor={theme.colors.textSecondary}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Contraseña</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="••••••••"
                        placeholderTextColor={theme.colors.textSecondary}
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={theme.typography.button}>INGRESAR</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.linkButton} onPress={() => navigation.navigate('Register')}>
                    <Text style={[theme.typography.body, { color: theme.colors.primary }]}>
                        ¿No tienes cuenta? Regístrate
                    </Text>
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
        padding: theme.spacing.l,
        justifyContent: 'center',
    },
    inputContainer: {
        marginBottom: theme.spacing.m,
    },
    label: {
        ...theme.typography.body,
        marginBottom: theme.spacing.s,
        color: theme.colors.text,
    },
    input: {
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        padding: theme.spacing.m,
        color: theme.colors.text,
        fontSize: 16,
    },
    button: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.m,
        borderRadius: 30,
        marginTop: theme.spacing.l,
        alignItems: 'center',
    },
    linkButton: {
        marginTop: theme.spacing.l,
        alignItems: 'center',
    },
});
