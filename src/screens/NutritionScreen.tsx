
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Animated, Easing } from 'react-native';
import { theme } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Droplet, ChevronLeft, ChevronRight, Flame, Target, TrendingDown, Check, CheckCircle2 } from 'lucide-react-native';

const AnimatedProgressBar = ({ width, color }: { width: number, color: string }) => {
    const animatedWidth = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(animatedWidth, {
            toValue: width,
            duration: 1000,
            useNativeDriver: false,
            easing: Easing.out(Easing.exp),
        }).start();
    }, [width]);

    return (
        <View style={styles.progressBarBg}>
            <Animated.View style={[
                styles.progressBarFill,
                {
                    width: animatedWidth.interpolate({
                        inputRange: [0, 100],
                        outputRange: ['0%', '100%']
                    }),
                    backgroundColor: color
                }
            ]} />
        </View>
    );
};

const MacroCard = ({ label, value, total, color }: { label: string, value: number, total: number, color: string }) => {
    const percentage = (value / total) * 100;

    return (
        <View style={styles.macroCard}>
            <Text style={[styles.macroLabel, { color }]}>{label}</Text>
            <Text style={styles.macroValue}>{value}g</Text>
            <AnimatedProgressBar width={percentage} color={color} />
            <Text style={styles.macroTotal}>de {total}g</Text>
        </View>
    );
};

// Definición de tipos para los alimentos
interface FoodItem {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    completed: boolean;
}

const MealSection = ({ title, items, onToggleItem, onAdd }: {
    title: string,
    items: FoodItem[],
    onToggleItem: (id: string) => void,
    onAdd: () => void
}) => {
    // Calcular totales de la sección
    const sectionCalories = items.reduce((sum, item) => sum + item.calories, 0);
    const allCompleted = items.length > 0 && items.every(i => i.completed);

    return (
        <View style={[styles.mealSection, allCompleted && styles.mealSectionCompleted]}>
            <View style={styles.mealHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={[styles.mealTitle, allCompleted && { color: theme.colors.text }]}>{title}</Text>
                    {allCompleted && <CheckCircle2 size={16} color={theme.colors.primary} style={{ marginLeft: 8 }} />}
                </View>
                <Text style={styles.mealCalories}>{sectionCalories} kcal</Text>
            </View>

            {items.length > 0 ? (
                <View style={styles.foodList}>
                    {items.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.foodItem}
                            onPress={() => onToggleItem(item.id)}
                        >
                            <View style={[styles.checkbox, item.completed && styles.checkboxChecked]}>
                                {item.completed && <Check size={12} color="black" />}
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.foodName, item.completed && styles.foodNameCompleted]}>
                                    {item.name}
                                </Text>
                                <Text style={styles.foodDetails}>
                                    {item.calories} kcal • P: {item.protein}g • C: {item.carbs}g • F: {item.fat}g
                                </Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            ) : (
                <Text style={styles.emptyStateText}>No registrado</Text>
            )}

            <TouchableOpacity style={styles.addButton} onPress={onAdd}>
                <Plus size={16} color={theme.colors.primary} />
                <Text style={styles.addButtonText}>Agregar Alimento</Text>
            </TouchableOpacity>
        </View>
    );
};

export const NutritionScreen = () => {
    const [waterIntake, setWaterIntake] = useState(3);
    const waterGoal = 8;
    const progressAnimation = useRef(new Animated.Value(0)).current;

    // Metas Diarias (Hardcoded por ahora, vendrían del perfil)
    const DAILY_GOALS = {
        calories: 2400,
        protein: 180,
        carbs: 250,
        fat: 70
    };

    // Estado local para comidas con datos nutricionales reales
    const [meals, setMeals] = useState<{ [key: string]: FoodItem[] }>({
        breakfast: [
            { id: 'b1', name: '3 Huevos revueltos', calories: 210, protein: 18, carbs: 2, fat: 15, completed: true },
            { id: 'b2', name: '2 Rebanadas pan integral', calories: 160, protein: 8, carbs: 30, fat: 2, completed: true },
            { id: 'b3', name: 'Café negro', calories: 5, protein: 0, carbs: 1, fat: 0, completed: false }
        ],
        lunch: [
            { id: 'l1', name: '200g Pechuga de pollo', calories: 330, protein: 62, carbs: 0, fat: 7, completed: false },
            { id: 'l2', name: '100g Arroz blanco', calories: 130, protein: 2, carbs: 28, fat: 0, completed: false },
            { id: 'l3', name: 'Ensalada mixta', calories: 50, protein: 1, carbs: 10, fat: 0, completed: false }
        ],
        dinner: [
            { id: 'd1', name: 'Licuado de proteína (Whey)', calories: 120, protein: 24, carbs: 3, fat: 1, completed: false },
            { id: 'd2', name: 'Almendras (30g)', calories: 170, protein: 6, carbs: 6, fat: 15, completed: false }
        ],
        snacks: []
    });

    const toggleMealItem = (section: string, id: string) => {
        setMeals(prev => ({
            ...prev,
            [section]: prev[section].map(item =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        }));
    };

    // Calcular Totales Consumidos (Solo items completados)
    const calculateTotals = () => {
        let calories = 0, protein = 0, carbs = 0, fat = 0;

        Object.values(meals).forEach(sectionItems => {
            sectionItems.forEach(item => {
                if (item.completed) {
                    calories += item.calories;
                    protein += item.protein;
                    carbs += item.carbs;
                    fat += item.fat;
                }
            });
        });

        return { calories, protein, carbs, fat };
    };

    const totals = calculateTotals();

    // Actualizar animación de barra de progreso principal
    useEffect(() => {
        const percentage = (totals.calories / DAILY_GOALS.calories) * 100;
        Animated.timing(progressAnimation, {
            toValue: percentage > 100 ? 100 : percentage, // Cap at 100
            duration: 800,
            useNativeDriver: false,
            easing: Easing.out(Easing.quad),
        }).start();
    }, [totals.calories]);

    const handleAddWater = () => {
        if (waterIntake < waterGoal) setWaterIntake(prev => prev + 1);
    };

    const handleRemoveWater = () => {
        if (waterIntake > 0) setWaterIntake(prev => prev - 1);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* Date Navigation */}
                <View style={styles.dateHeader}>
                    <TouchableOpacity><ChevronLeft size={24} color={theme.colors.textSecondary} /></TouchableOpacity>
                    <Text style={theme.typography.h2}>Hoy, 31 Ene</Text>
                    <TouchableOpacity><ChevronRight size={24} color={theme.colors.textSecondary} /></TouchableOpacity>
                </View>

                {/* Goal Context */}
                <View style={styles.goalBadge}>
                    <Target size={16} color={theme.colors.primary} style={{ marginRight: 6 }} />
                    <Text style={styles.goalText}>Objetivo: <Text style={{ fontWeight: 'bold', color: theme.colors.primary }}>Déficit Moderado</Text></Text>
                    <View style={styles.goalPill}>
                        <TrendingDown size={12} color="black" />
                        <Text style={styles.goalPillText}>-300 kcal</Text>
                    </View>
                </View>

                {/* Hero: Calories */}
                <View style={styles.heroCard}>
                    <View style={styles.heroHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Flame color={theme.colors.primary} size={24} style={{ marginRight: 8 }} />
                            <Text style={theme.typography.h2}>{totals.calories}</Text>
                        </View>
                        <Text style={styles.heroTarget}>/ {DAILY_GOALS.calories} kcal</Text>
                    </View>
                    <Text style={styles.heroSubtitle}>Restantes: {Math.max(0, DAILY_GOALS.calories - totals.calories)} kcal</Text>

                    {/* Main Progress Bar Animated */}
                    <View style={styles.mainProgressBg}>
                        <Animated.View style={[
                            styles.mainProgressFill,
                            {
                                width: progressAnimation.interpolate({
                                    inputRange: [0, 100],
                                    outputRange: ['0%', '100%']
                                })
                            }
                        ]} />
                    </View>
                </View>

                {/* Macros Row */}
                <View style={styles.macrosRow}>
                    <MacroCard label="Proteína" value={totals.protein} total={DAILY_GOALS.protein} color="#6E44FF" />
                    <MacroCard label="Carbs" value={totals.carbs} total={DAILY_GOALS.carbs} color="#CCFF00" />
                    <MacroCard label="Grasa" value={totals.fat} total={DAILY_GOALS.fat} color="#FF4444" />
                </View>

                {/* Hydration Widget */}
                <View style={styles.waterCard}>
                    <View style={styles.waterHeader}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Droplet color="#4da6ff" size={20} style={{ marginRight: 8 }} />
                            <Text style={styles.waterTitle}>Hidratación</Text>
                        </View>
                        <Text style={styles.waterCount}>{waterIntake} / {waterGoal} vasos</Text>
                    </View>
                    <View style={styles.glassContainer}>
                        {Array.from({ length: waterGoal }).map((_, i) => (
                            <TouchableOpacity
                                key={i}
                                onPress={i < waterIntake ? handleRemoveWater : handleAddWater}
                                style={[styles.glass, i < waterIntake && styles.glassFilled]}
                            />
                        ))}
                    </View>
                </View>

                {/* Meals List Checklist */}
                <View style={styles.mealsContainer}>
                    <Text style={styles.sectionTitle}>Plan de Alimentación</Text>

                    <MealSection
                        title="Desayuno"
                        items={meals.breakfast}
                        onToggleItem={(id) => toggleMealItem('breakfast', id)}
                        onAdd={() => Alert.alert('Agregar', 'Buscador de alimentos')}
                    />
                    <MealSection
                        title="Almuerzo"
                        items={meals.lunch}
                        onToggleItem={(id) => toggleMealItem('lunch', id)}
                        onAdd={() => Alert.alert('Agregar', 'Buscador de alimentos')}
                    />
                    <MealSection
                        title="Cena"
                        items={meals.dinner}
                        onToggleItem={(id) => toggleMealItem('dinner', id)}
                        onAdd={() => Alert.alert('Agregar', 'Buscador de alimentos')}
                    />
                    <MealSection
                        title="Snacks"
                        items={meals.snacks}
                        onToggleItem={(id) => toggleMealItem('snacks', id)}
                        onAdd={() => Alert.alert('Agregar', 'Buscador de alimentos')}
                    />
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
    },
    dateHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.l,
    },
    // Hero
    heroCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: 16,
        padding: theme.spacing.l,
        marginBottom: theme.spacing.m,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    heroHeader: {
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        marginBottom: 4,
    },
    heroTarget: {
        color: theme.colors.textSecondary,
        fontSize: 16,
    },
    heroSubtitle: {
        color: theme.colors.textSecondary,
        fontSize: 14,
        marginBottom: 16,
    },
    mainProgressBg: {
        height: 12,
        backgroundColor: '#2A2A2A',
        borderRadius: 6,
        overflow: 'hidden',
    },
    mainProgressFill: {
        height: '100%',
        backgroundColor: theme.colors.primary,
        borderRadius: 6,
    },
    // Macros
    macrosRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.m,
        gap: 8,
    },
    macroCard: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: 'center',
    },
    macroLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    macroValue: {
        color: theme.colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    progressBarBg: {
        width: '100%',
        height: 6,
        backgroundColor: '#2A2A2A',
        borderRadius: 3,
        marginBottom: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    macroTotal: {
        color: theme.colors.textSecondary,
        fontSize: 10,
    },
    // Water
    waterCard: {
        backgroundColor: 'rgba(77, 166, 255, 0.1)',
        borderRadius: 16,
        padding: theme.spacing.m,
        marginBottom: theme.spacing.xl,
        borderWidth: 1,
        borderColor: '#4da6ff',
    },
    waterHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    waterTitle: {
        color: '#4da6ff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    waterCount: {
        color: '#4da6ff',
        fontSize: 14,
    },
    glassContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    glass: {
        width: 30,
        height: 40,
        backgroundColor: 'rgba(77, 166, 255, 0.2)',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#4da6ff',
    },
    glassFilled: {
        backgroundColor: '#4da6ff',
    },
    // Meals
    mealsContainer: {
        marginBottom: 80, // Space for Fab or Bottom Tab
    },
    mealSection: {
        backgroundColor: theme.colors.surface,
        borderRadius: 12,
        padding: theme.spacing.m,
        marginBottom: theme.spacing.m,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    mealSectionCompleted: {
        borderColor: theme.colors.primary,
        backgroundColor: 'rgba(204, 255, 0, 0.02)',
    },
    mealHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    mealTitle: {
        color: theme.colors.primary,
        fontSize: 16,
        fontWeight: 'bold',
    },
    mealCalories: {
        color: theme.colors.text,
        fontWeight: '600',
    },
    foodList: {
        marginBottom: 12,
    },
    foodItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: theme.colors.textSecondary,
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxChecked: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    foodName: {
        color: theme.colors.text,
        fontSize: 14,
        flex: 1,
    },
    foodNameCompleted: {
        color: theme.colors.textSecondary,
        textDecorationLine: 'line-through',
    },
    foodDetails: {
        color: theme.colors.textSecondary,
        fontSize: 10,
        marginTop: 2,
    },
    emptyStateText: {
        color: theme.colors.textSecondary,
        fontSize: 12,
        fontStyle: 'italic',
        marginBottom: 12,
    },
    addButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 8,
        borderStyle: 'dashed',
    },
    addButtonText: {
        color: theme.colors.primary,
        fontSize: 14,
        marginLeft: 8,
    },
    // Goal Badge
    goalBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(204, 255, 0, 0.1)',
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: theme.spacing.m,
        borderWidth: 1,
        borderColor: 'rgba(204, 255, 0, 0.2)',
    },
    goalText: {
        color: theme.colors.textSecondary,
        fontSize: 12,
        marginRight: 8,
    },
    goalPill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 10,
    },
    goalPillText: {
        color: 'black',
        fontSize: 10,
        fontWeight: 'bold',
        marginLeft: 2,
    },
    sectionTitle: {
        color: theme.colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
    },
});
