import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { theme } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export const SetupScreen = ({ navigation }: any) => {
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [age, setAge] = useState('');

    const handleSave = () => {
        // Aquí iría la lógica de cálculo de Macros
        navigation.replace('MainTabs');
    };

    const handleSkip = () => {
        navigation.replace('MainTabs');
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={[theme.typography.h1, { marginBottom: 16 }]}>Configura tu Perfil</Text>
                <Text style={[theme.typography.body, { marginBottom: 32 }]}>
                    Necesitamos estos datos para calcular tus macros y entrenamientos personalizados.
                </Text>

                <View style={styles.row}>
                    <View style={[styles.inputContainer, { flex: 1, marginRight: 8 }]}>
                        <Text style={styles.label}>Peso (kg)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="70"
                            placeholderTextColor={theme.colors.textSecondary}
                            keyboardType="numeric"
                            value={weight}
                            onChangeText={setWeight}
                        />
                    </View>

                    <View style={[styles.inputContainer, { flex: 1, marginLeft: 8 }]}>
                        <Text style={styles.label}>Altura (cm)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="175"
                            placeholderTextColor={theme.colors.textSecondary}
                            keyboardType="numeric"
                            value={height}
                            onChangeText={setHeight}
                        />
                    </View>
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Edad</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="25"
                        placeholderTextColor={theme.colors.textSecondary}
                        keyboardType="numeric"
                        value={age}
                        onChangeText={setAge}
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleSave}>
                    <Text style={theme.typography.button}>CALCULAR Y CONTINUAR</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                    <Text style={[theme.typography.body, { color: theme.colors.textSecondary }]}>
                        Omitir por ahora
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.l,
        justifyContent: 'center',
        flexGrow: 1,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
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
    skipButton: {
        marginTop: theme.spacing.l,
        alignItems: 'center',
        padding: theme.spacing.m,
    },
});
