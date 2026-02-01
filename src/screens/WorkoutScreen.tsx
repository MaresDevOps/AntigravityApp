import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Modal, FlatList } from 'react-native';
import { theme } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dumbbell, PersonStanding, Flame, Timer, CheckCircle2, ChevronRight, Play, Trophy } from 'lucide-react-native';

// Tipos
type SportType = 'gym' | 'calisthenics' | 'running' | 'swimming' | 'home' | 'none';
type GoalType = 'bulk' | 'cut' | 'maintenance' | 'strength' | 'recomp';

interface Exercise {
    id: string;
    name: string;
    sets: number;
    reps: string;
    note?: string;
    completed: boolean;
}

interface Routine {
    title: string;
    description: string;
    duration: string;
    intensity: 'Alta' | 'Media' | 'Baja' | 'Muy Alta';
    exercises: Exercise[];
}

// Datos Mock de Deportes
const SPORTS = [
    { id: 'gym', label: 'Gimnasio / Pesas', icon: Dumbbell, desc: 'Entrenamiento de fuerza y resistencia.' },
    { id: 'calisthenics', label: 'Calistenia', icon: PersonStanding, desc: 'Peso corporal y barras.' },
    { id: 'running', label: 'Running', icon: Flame, desc: 'Carrera y resistencia cardiovascular.' },
    { id: 'home', label: 'En Casa', icon: Trophy, desc: 'Sin equipo, alta intensidad.' },
];

// Generador de Rutinas (Simplificado)
const getRoutine = (sport: SportType, goal: GoalType): Routine => {
    // 1. GIMNASIO
    if (sport === 'gym') {
        if (goal === 'bulk' || goal === 'strength') {
            return {
                title: 'Push Day (Empuje Puro)',
                description: 'Enfoque en pecho, hombros y tríceps con cargas altas para hipertrofia.',
                duration: '75 min',
                intensity: 'Alta',
                exercises: [
                    { id: 'e1', name: 'Press Banca Plano con Barra', sets: 4, reps: '6-8', completed: false, note: 'Sobrecarga progresiva clave.' },
                    { id: 'e2', name: 'Press Militar con Mancuernas', sets: 3, reps: '8-10', completed: false },
                    { id: 'e3', name: 'Fondos en Paralelas (Lastrados)', sets: 3, reps: '10-12', completed: false },
                    { id: 'e4', name: 'Elevaciones Laterales', sets: 4, reps: '12-15', completed: false, note: 'Controla la bajada.' },
                    { id: 'e5', name: 'Extensiones de Tríceps en Polea', sets: 3, reps: '12-15', completed: false }
                ]
            };
        } else { // Cut / Recomp
            return {
                title: 'Full Body Metabólico',
                description: 'Alta densidad de trabajo para mantener masa muscular y quemar calorías.',
                duration: '60 min',
                intensity: 'Alta',
                exercises: [
                    { id: 'e1', name: 'Sentadilla Goblet', sets: 4, reps: '12-15', completed: false },
                    { id: 'e2', name: 'Remo con Barra', sets: 4, reps: '10-12', completed: false },
                    { id: 'e3', name: 'Press de Hombro Arnold', sets: 3, reps: '12-15', completed: false },
                    { id: 'e4', name: 'Zancadas Caminando', sets: 3, reps: '20 pasos', completed: false },
                    { id: 'e5', name: 'Plancha Abdominal', sets: 4, reps: '45 seg', completed: false }
                ]
            };
        }
    }

    // 2. RUNNING
    if (sport === 'running') {
        return {
            title: 'Intervalos HIIT',
            description: 'Carrera fraccionada para mejorar VO2 Max y quemar grasa.',
            duration: '45 min',
            intensity: 'Muy Alta',
            exercises: [
                { id: 'r1', name: 'Calentamiento Suave', sets: 1, reps: '10 min', completed: false },
                { id: 'r2', name: 'Sprints Máxima Velocidad', sets: 8, reps: '30 seg', completed: false, note: 'Descanso activo 90 seg entre series.' },
                { id: 'r3', name: 'Enfriamiento', sets: 1, reps: '5 min', completed: false }
            ]
        };
    }

    // Default: HOME / OTHERS
    return {
        title: 'Circuito Funcional',
        description: 'Entrenamiento de cuerpo completo sin equipo.',
        duration: '30 min',
        intensity: 'Media',
        exercises: [
            { id: 'h1', name: 'Burpees', sets: 4, reps: '15', completed: false },
            { id: 'h2', name: 'Flexiones (Push Ups)', sets: 4, reps: 'Al fallo', completed: false },
            { id: 'h3', name: 'Sentadillas con Salto', sets: 4, reps: '20', completed: false },
            { id: 'h4', name: 'Mountain Climbers', sets: 4, reps: '40 seg', completed: false }
        ]
    };
};

export const WorkoutScreen = () => {
    // Estado Mock: En una app real esto vendría del contexto global del usuario
    const [userSport, setUserSport] = useState<SportType | null>(null);
    const [userGoal, setUserGoal] = useState<GoalType>('bulk'); // Ejemplo: Volumen
    const [routine, setRoutine] = useState<Routine | null>(null);

    // Inicializar rutina si hay deporte seleccionado
    React.useEffect(() => {
        if (userSport) {
            setRoutine(getRoutine(userSport, userGoal));
        }
    }, [userSport, userGoal]);

    const toggleExercise = (id: string) => {
        if (!routine) return;
        const newExercises = routine.exercises.map(ex =>
            ex.id === id ? { ...ex, completed: !ex.completed } : ex
        );
        setRoutine({ ...routine, exercises: newExercises });
    };

    // VISTA 1: SELECCIÓN DE DEPORTE
    if (!userSport) {
        return (
            <SafeAreaView style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Text style={[theme.typography.h1, { marginBottom: 8 }]}>¿Cómo entrenas?</Text>
                    <Text style={[theme.typography.body, { marginBottom: 24, color: theme.colors.textSecondary }]}>
                        Adaptaremos tu plan de {userGoal === 'bulk' ? 'Volumen' : 'Déficit'} a tu disciplina favorita.
                    </Text>

                    <View style={styles.grid}>
                        {SPORTS.map((sport) => (
                            <TouchableOpacity
                                key={sport.id}
                                style={styles.sportCard}
                                onPress={() => setUserSport(sport.id as SportType)}
                            >
                                <View style={styles.sportIconBg}>
                                    <sport.icon size={32} color={theme.colors.primary} />
                                </View>
                                <Text style={styles.sportLabel}>{sport.label}</Text>
                                <Text style={styles.sportDesc}>{sport.desc}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }

    // VISTA 2: RUTINA DIARIA
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header Routine */}
                <View style={styles.routineHeader}>
                    <View>
                        <Text style={theme.typography.h2}>{routine?.title}</Text>
                        <Text style={styles.routineSubText}>{routine?.duration} • Intensidad {routine?.intensity}</Text>
                    </View>
                    <TouchableOpacity onPress={() => setUserSport(null)}>
                        <Text style={{ color: theme.colors.primary, fontSize: 12 }}>Cambiar</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.routineContext}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80' }}
                        style={styles.routineImage}
                    />
                    <View style={styles.routineOverlay}>
                        <Text style={styles.routineDesc}>{routine?.description}</Text>
                    </View>
                </View>

                {/* Exercises List */}
                <View style={styles.exercisesList}>
                    {routine?.exercises.map((ex, index) => (
                        <TouchableOpacity
                            key={ex.id}
                            style={[styles.exerciseCard, ex.completed && styles.exerciseCardCompleted]}
                            onPress={() => toggleExercise(ex.id)}
                        >
                            <View style={styles.exerciseIndex}>
                                <Text style={styles.indexText}>{index + 1}</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={[styles.exerciseName, ex.completed && styles.exerciseNameCompleted]}>
                                    {ex.name}
                                </Text>
                                <Text style={styles.exerciseDetails}>
                                    {ex.sets} Series x {ex.reps}
                                </Text>
                                {ex.note && <Text style={styles.exerciseNote}>💡 {ex.note}</Text>}
                            </View>
                            <View style={[styles.checkbox, ex.completed && styles.checkboxChecked]}>
                                {ex.completed && <CheckCircle2 size={16} color="black" />}
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.startWorkoutBtn}>
                    <Play size={20} color="black" fill="black" />
                    <Text style={styles.startWorkoutText}>COMENZAR RUTINA</Text>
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
    scrollContent: {
        padding: theme.spacing.m,
    },
    // Selector
    grid: {
        gap: 16,
    },
    sportCard: {
        backgroundColor: theme.colors.surface,
        borderRadius: 16,
        padding: theme.spacing.l,
        borderWidth: 1,
        borderColor: theme.colors.border,
        alignItems: 'center',
    },
    sportIconBg: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(204, 255, 0, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    sportLabel: {
        color: theme.colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    sportDesc: {
        color: theme.colors.textSecondary,
        textAlign: 'center',
        fontSize: 14,
    },
    // Routine
    routineHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    routineSubText: {
        color: theme.colors.textSecondary,
        marginTop: 4,
    },
    routineContext: {
        height: 160,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 24,
        position: 'relative',
    },
    routineImage: {
        width: '100%',
        height: '100%',
        opacity: 0.6,
    },
    routineOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: 16,
        justifyContent: 'flex-end',
    },
    routineDesc: {
        color: 'white',
        fontSize: 14,
        fontWeight: '500',
    },
    exercisesList: {
        gap: 12,
        marginBottom: 40,
    },
    exerciseCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    exerciseCardCompleted: {
        borderColor: theme.colors.primary,
        backgroundColor: 'rgba(204, 255, 0, 0.05)',
    },
    exerciseIndex: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: theme.colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    indexText: {
        color: theme.colors.textSecondary,
        fontWeight: 'bold',
    },
    exerciseName: {
        color: theme.colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    exerciseNameCompleted: {
        textDecorationLine: 'line-through',
        color: theme.colors.textSecondary,
    },
    exerciseDetails: {
        color: theme.colors.primary,
        fontSize: 14,
        fontWeight: '600',
    },
    exerciseNote: {
        color: theme.colors.textSecondary,
        fontSize: 12,
        marginTop: 4,
        fontStyle: 'italic',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: theme.colors.textSecondary,
        marginLeft: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxChecked: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    startWorkoutBtn: {
        flexDirection: 'row',
        backgroundColor: theme.colors.primary,
        padding: 16,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 40,
    },
    startWorkoutText: {
        color: 'black',
        fontWeight: 'bold',
        fontSize: 16,
        marginLeft: 8,
    },
});
