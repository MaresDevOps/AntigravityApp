import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { theme } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Flame, Utensils, Droplets, ChevronRight, Bell, Trophy, ArrowRight, Play } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

// Mock Data for "Today"
const TODAY_DATA = {
    calories: { current: 1450, target: 2800 },
    protein: { current: 110, target: 180 },
    water: { current: 3, target: 8 }, // glasses
    nextMeal: {
        title: 'Merienda',
        time: '17:30',
        items: 'Yogurt Griego + Frutos Secos',
        calories: 320
    },
    workout: {
        title: 'Empuje (Pecho + Hombro)',
        duration: '75 min',
        intensity: 'Alta',
        completed: false
    }
};

export const DashboardScreen = () => {
    const navigation = useNavigation();
    const [waterIntake, setWaterIntake] = useState(TODAY_DATA.water.current);

    const addWater = () => {
        if (waterIntake < TODAY_DATA.water.target) {
            setWaterIntake(prev => prev + 1);
        }
    };

    const CalorieProgress = () => {
        const progress = TODAY_DATA.calories.current / TODAY_DATA.calories.target;
        return (
            <View style={styles.macroContainer}>
                <View style={styles.macroHeader}>
                    <View>
                        <Text style={theme.typography.h3}>Calorías</Text>
                        <Text style={styles.macroSubtext}>Objetivo: {TODAY_DATA.calories.target}</Text>
                    </View>
                    <Text style={styles.macroValue}>
                        {TODAY_DATA.calories.current} <Text style={{ fontSize: 14, color: theme.colors.textSecondary }}>kcal</Text>
                    </Text>
                </View>
                <View style={styles.progressBarBg}>
                    <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={theme.typography.body}>Sáb, 31 Ene</Text>
                        <Text style={theme.typography.h1}>Hola, Atleta</Text>
                    </View>
                    <TouchableOpacity style={styles.notifButton}>
                        <Bell size={24} color={theme.colors.text} />
                        <View style={styles.badge} />
                    </TouchableOpacity>
                </View>

                {/* Main Insight / Motivation */}
                <View style={styles.insightCard}>
                    <View style={styles.insightContent}>
                        <Trophy size={24} color={theme.colors.primary} style={{ marginBottom: 8 }} />
                        <Text style={[theme.typography.h3, { color: 'black' }]}>Racha: 5 Días</Text>
                        <Text style={{ color: 'rgba(0,0,0,0.7)', marginTop: 4 }}>
                            ¡Sigue así! La consistencia es la clave del progreso.
                        </Text>
                    </View>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&q=80' }}
                        style={styles.insightImage}
                    />
                </View>

                {/* Section Title */}
                <Text style={styles.sectionTitle}>Tu Plan de Hoy</Text>

                {/* Workout Card */}
                <TouchableOpacity
                    style={styles.actionCard}
                    onPress={() => navigation.navigate({ name: 'Workout' } as any)}
                >
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80' }}
                        style={styles.actionBg}
                    />
                    <View style={styles.actionOverlay}>
                        <View style={styles.tagContainer}>
                            <Flame size={14} color="black" />
                            <Text style={styles.tagText}>ENTRENAMIENTO</Text>
                        </View>
                        <View>
                            <Text style={styles.actionTitle}>{TODAY_DATA.workout.title}</Text>
                            <Text style={styles.actionSubtitle}>{TODAY_DATA.workout.duration} • Intensidad {TODAY_DATA.workout.intensity}</Text>
                        </View>
                        <View style={styles.actionBtn}>
                            <Text style={styles.actionBtnText}>Ver Rutina</Text>
                            <Play size={16} color="black" fill="black" />
                        </View>
                    </View>
                </TouchableOpacity>

                {/* Nutrition Summary */}
                <View style={styles.nutritionCard}>
                    <View style={styles.cardHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <Utensils size={20} color={theme.colors.primary} />
                            <Text style={theme.typography.h3}>Nutrición</Text>
                        </View>
                        <TouchableOpacity onPress={() => navigation.navigate({ name: 'Nutrition' } as any)}>
                            <ChevronRight size={20} color={theme.colors.partially_transparent_white} />
                        </TouchableOpacity>
                    </View>

                    <CalorieProgress />

                    <View style={styles.divider} />

                    <View style={styles.nextMealContainer}>
                        <Text style={styles.nextMealLabel}>PRÓXIMA COMIDA • {TODAY_DATA.nextMeal.time}</Text>
                        <View style={styles.nextMealRow}>
                            <Text style={styles.nextMealTitle}>{TODAY_DATA.nextMeal.title}</Text>
                            <Text style={styles.nextMealCals}>{TODAY_DATA.nextMeal.calories} kcal</Text>
                        </View>
                        <Text style={styles.nextMealItems}>{TODAY_DATA.nextMeal.items}</Text>
                    </View>
                </View>

                {/* Water Tracker */}
                <View style={[styles.nutritionCard, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <View style={styles.waterIconBg}>
                            <Droplets size={24} color="#3399FF" />
                        </View>
                        <View>
                            <Text style={theme.typography.h3}>Hidratación</Text>
                            <Text style={styles.macroSubtext}>{waterIntake} / {TODAY_DATA.water.target} vasos</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.addWaterBtn} onPress={addWater}>
                        <Text style={styles.addWaterText}>+ 250ml</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    scrollContent: {
        padding: theme.spacing.m,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    notifButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    badge: {
        position: 'absolute',
        top: 12,
        right: 14,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: theme.colors.primary,
    },

    // Insight Card
    insightCard: {
        backgroundColor: theme.colors.primary,
        borderRadius: 20,
        padding: 20,
        flexDirection: 'row',
        overflow: 'hidden',
        marginBottom: 32,
        height: 120,
    },
    insightContent: {
        flex: 1,
        zIndex: 1,
        justifyContent: 'center',
    },
    insightImage: {
        position: 'absolute',
        right: -20,
        top: -20,
        width: 140,
        height: 160,
        opacity: 0.8,
        transform: [{ rotate: '15deg' }]
    },

    sectionTitle: {
        ...theme.typography.h2,
        marginBottom: 16,
    },

    // Action Card (Workout)
    actionCard: {
        height: 200,
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 24,
        backgroundColor: theme.colors.surface,
    },
    actionBg: {
        ...StyleSheet.absoluteFillObject,
    },
    actionOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 20,
        justifyContent: 'space-between',
    },
    tagContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.primary,
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 6,
    },
    tagText: {
        color: 'black',
        fontSize: 12,
        fontWeight: 'bold',
    },
    actionTitle: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    actionSubtitle: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        alignSelf: 'flex-start',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        gap: 8,
    },
    actionBtnText: {
        fontWeight: 'bold',
        color: 'black',
    },

    // Nutrition Card
    nutritionCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    macroContainer: {
        marginBottom: 16,
    },
    macroHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 8,
    },
    macroSubtext: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
    macroValue: {
        color: theme.colors.text,
        fontSize: 20,
        fontWeight: 'bold',
    },
    progressBarBg: {
        height: 8,
        backgroundColor: theme.colors.background,
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: theme.colors.primary,
        borderRadius: 4,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        marginVertical: 16,
    },
    nextMealContainer: {
        gap: 4,
    },
    nextMealLabel: {
        color: theme.colors.textSecondary,
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginBottom: 4,
    },
    nextMealRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    nextMealTitle: {
        color: theme.colors.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    nextMealCals: {
        color: theme.colors.primary,
        fontWeight: 'bold',
    },
    nextMealItems: {
        color: theme.colors.textSecondary,
        fontSize: 14,
    },

    // Water
    waterIconBg: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(51, 153, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    addWaterBtn: {
        backgroundColor: '#3399FF',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 16,
    },
    addWaterText: {
        color: 'white',
        fontWeight: 'bold',
    }
});
