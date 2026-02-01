
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Alert, FlatList } from 'react-native';
import { theme } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, Settings, Wallet, Ruler, Utensils, Edit2, Target, CheckCircle2 } from 'lucide-react-native';

const SectionHeader = ({ title, icon: Icon }: { title: string, icon: any }) => (
    <View style={styles.sectionHeader}>
        <Icon size={20} color={theme.colors.primary} />
        <Text style={styles.sectionTitle}>{title}</Text>
    </View>
);

const InfoRow = ({ label, value, onEdit }: { label: string, value: string, onEdit?: () => void }) => (
    <TouchableOpacity style={styles.infoRow} onPress={onEdit} disabled={!onEdit}>
        <View>
            <Text style={styles.infoLabel}>{label}</Text>
            <Text style={styles.infoValue}>{value}</Text>
        </View>
        {onEdit && <Edit2 size={16} color={theme.colors.textSecondary} />}
    </TouchableOpacity>
);

const OBJECTIVES = [
    { id: 'bulk_lean', label: 'Volumen Limpio', desc: 'Superávit ligero para ganar músculo con mínima grasa' },
    { id: 'bulk_dirty', label: 'Volumen (Bulking)', desc: 'Superávit alto para máxima ganancia de peso y fuerza' },
    { id: 'cut_moderate', label: 'Déficit Moderado', desc: 'Pérdida de grasa sostenibie y preservación muscular' },
    { id: 'cut_aggressive', label: 'Déficit Agresivo', desc: 'Mini-cut rápido para eventos o definición urgente' },
    { id: 'recomp', label: 'Recomposición', desc: 'Perder grasa y ganar músculo simultáneamente' },
    { id: 'maintenance', label: 'Mantenimiento', desc: 'Optimizar rendimiento manteniendo el peso actual' },
    { id: 'powerlifting', label: 'Fuerza Máxima', desc: 'Enfoque puramente en subir los básicos (SBD)' },
    { id: 'health_sugar', label: 'Control Glucémico', desc: 'Estabilizar niveles de azúcar e insulina' },
    { id: 'wellness', label: 'Salud General', desc: 'Vitalidad, digestión y energía diaria' },
];

export const ProfileScreen = () => {
    // Estados para datos editables
    const [budget, setBudget] = useState('800 - 1200');
    const [isEditingBudget, setIsEditingBudget] = useState(false);
    const [tempBudget, setTempBudget] = useState('');

    // Estados para Objetivo
    const [objective, setObjective] = useState(OBJECTIVES[1]); // Default Hipertrofia
    const [isEditingObjective, setIsEditingObjective] = useState(false);

    const handleEditBudget = () => {
        setTempBudget(budget);
        setIsEditingBudget(true);
    };

    const saveBudget = () => {
        setBudget(tempBudget);
        setIsEditingBudget(false);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header con Avatar y Objetivo Editable */}
                <View style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarText}>US</Text>
                        </View>
                        <TouchableOpacity style={styles.editBadge}>
                            <Settings size={16} color="black" />
                        </TouchableOpacity>
                    </View>
                    <Text style={theme.typography.h2}>Usuario SCULPT</Text>

                    <TouchableOpacity
                        style={styles.objectivePill}
                        onPress={() => setIsEditingObjective(true)}
                    >
                        <Target size={14} color={theme.colors.primary} style={{ marginRight: 6 }} />
                        <Text style={styles.objectiveText}>{objective.label}</Text>
                        <Edit2 size={12} color={theme.colors.textSecondary} style={{ marginLeft: 6 }} />
                    </TouchableOpacity>
                </View>

                {/* Resumen Rápido (Stats) */}
                <View style={styles.statsGrid}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>75.5</Text>
                        <Text style={styles.statLabel}>kg Peso</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>18%</Text>
                        <Text style={styles.statLabel}>Grasa</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>2400</Text>
                        <Text style={styles.statLabel}>Kcal Meta</Text>
                    </View>
                </View>

                {/* Modal: Editar Presupuesto */}
                <Modal
                    animationType="fade"
                    transparent={true}
                    visible={isEditingBudget}
                    onRequestClose={() => setIsEditingBudget(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Editar Presupuesto Semanal (MXN)</Text>
                            <TextInput
                                style={styles.modalInput}
                                value={tempBudget}
                                onChangeText={setTempBudget}
                                placeholder="Ej. 1000 - 1500"
                                placeholderTextColor={theme.colors.textSecondary}
                                autoFocus
                            />
                            <View style={styles.modalButtons}>
                                <TouchableOpacity onPress={() => setIsEditingBudget(false)} style={styles.modalButtonCancel}>
                                    <Text style={{ color: theme.colors.text }}>Cancelar</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={saveBudget} style={styles.modalButtonSave}>
                                    <Text style={{ color: 'black', fontWeight: 'bold' }}>Guardar</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>

                {/* Modal: Seleccionar Objetivo */}
                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={isEditingObjective}
                    onRequestClose={() => setIsEditingObjective(false)}
                >
                    <View style={styles.bottomSheetOverlay}>
                        <View style={styles.bottomSheetContent}>
                            <Text style={styles.bottomSheetTitle}>Define tu Objetivo</Text>
                            <Text style={styles.bottomSheetSubtitle}>Selecciona la meta que guiará tu plan.</Text>

                            <FlatList
                                data={OBJECTIVES}
                                keyExtractor={(item) => item.id}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        style={[
                                            styles.objectiveOption,
                                            objective.id === item.id && styles.objectiveOptionSelected
                                        ]}
                                        onPress={() => {
                                            setObjective(item);
                                            setIsEditingObjective(false);
                                        }}
                                    >
                                        <View style={{ flex: 1 }}>
                                            <Text style={[
                                                styles.objectiveOptionLabel,
                                                objective.id === item.id && { color: theme.colors.primary }
                                            ]}>{item.label}</Text>
                                            <Text style={styles.objectiveOptionDesc}>{item.desc}</Text>
                                        </View>
                                        {objective.id === item.id && <CheckCircle2 size={20} color={theme.colors.primary} />}
                                    </TouchableOpacity>
                                )}
                                style={{ maxHeight: 400 }}
                            />

                            <TouchableOpacity onPress={() => setIsEditingObjective(false)} style={styles.closeButton}>
                                <Text style={styles.closeButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>

                {/* Sección: Progreso Visual */}
                <View style={styles.section}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <SectionHeader title="Progreso Visual" icon={Camera} />
                        <TouchableOpacity>
                            <Text style={{ color: theme.colors.primary, fontSize: 14 }}>Ver todo</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoScroll}>
                        <TouchableOpacity style={styles.addPhotoCard}>
                            <Camera size={24} color={theme.colors.textSecondary} />
                            <Text style={styles.addPhotoText}>Subir Foto</Text>
                        </TouchableOpacity>
                        {[1, 2].map((i) => (
                            <View key={i} style={styles.photoPlaceholder}>
                                <Text style={{ color: theme.colors.textSecondary }}>Semana {i}</Text>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Sección: Planificación Financiera */}
                <View style={styles.section}>
                    <SectionHeader title="Planificación & Estilo de Vida" icon={Wallet} />
                    <Text style={styles.helperText}>Toca cualquier dato para editarlo.</Text>
                    <View style={styles.card}>
                        <InfoRow
                            label="Presupuesto Semanal"
                            value={`$${budget} MXN`}
                            onEdit={handleEditBudget}
                        />
                        <View style={styles.divider} />
                        <InfoRow label="Tiempo para cocinar" value="Moderado (45 min)" onEdit={() => Alert.alert('Próximamente', 'Editor de tiempo')} />
                        <View style={styles.divider} />
                        <InfoRow label="Lugar de compra" value="Supermercado + Mercado" onEdit={() => Alert.alert('Próximamente', 'Selector de super')} />
                    </View>
                </View>

                {/* Sección: Preferencias Alimentarias */}
                <View style={styles.section}>
                    <SectionHeader title="Preferencias Alimentarias" icon={Utensils} />
                    <View style={styles.card}>
                        <InfoRow label="Me gusta" value="Pollo, Res, Arroz, Papa" onEdit={() => { }} />
                        <View style={styles.divider} />
                        <InfoRow label="No me gusta" value="Brócoli, Pescado crudo" onEdit={() => { }} />
                        <View style={styles.divider} />
                        <InfoRow label="Alergias / Intolerancias" value="Ninguna" onEdit={() => { }} />
                    </View>
                </View>

                {/* Sección: Medidas Corporales */}
                <View style={styles.section}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                        <SectionHeader title="Medidas Corporales" icon={Ruler} />
                        <TouchableOpacity>
                            <Text style={{ color: theme.colors.primary, fontSize: 14 }}>Actualizar</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.measuresGrid}>
                        <View style={styles.measureItem}>
                            <Text style={styles.measureValue}>102 cm</Text>
                            <Text style={styles.measureLabel}>Pecho</Text>
                        </View>
                        <View style={styles.measureItem}>
                            <Text style={styles.measureValue}>85 cm</Text>
                            <Text style={styles.measureLabel}>Cintura</Text>
                        </View>
                        <View style={styles.measureItem}>
                            <Text style={styles.measureValue}>38 cm</Text>
                            <Text style={styles.measureLabel}>Brazo</Text>
                        </View>
                        <View style={styles.measureItem}>
                            <Text style={styles.measureValue}>60 cm</Text>
                            <Text style={styles.measureLabel}>Pierna</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Cerrar Sesión</Text>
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
    header: {
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: theme.spacing.m,
    },
    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: theme.colors.surface,
        borderWidth: 2,
        borderColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 24,
        color: theme.colors.primary,
        fontWeight: 'bold',
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: theme.colors.primary,
        padding: 6,
        borderRadius: 20,
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.xl,
    },
    statCard: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: 12,
        alignItems: 'center',
        marginHorizontal: 4,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    statValue: {
        color: theme.colors.text,
        fontSize: 20,
        fontWeight: 'bold',
    },
    statLabel: {
        color: theme.colors.textSecondary,
        fontSize: 12,
        marginTop: 4,
    },
    section: {
        marginBottom: theme.spacing.xl,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    sectionTitle: {
        color: theme.colors.text,
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 8,
    },
    helperText: {
        color: theme.colors.textSecondary,
        fontSize: 12,
        marginBottom: 8,
        fontStyle: 'italic',
    },
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: 12,
        padding: theme.spacing.m,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    infoLabel: {
        color: theme.colors.textSecondary,
        fontSize: 14,
        marginBottom: 4,
    },
    infoValue: {
        color: theme.colors.text,
        fontSize: 16,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        marginVertical: 4,
    },
    // Photos
    photoScroll: {
        flexDirection: 'row',
    },
    addPhotoCard: {
        width: 100,
        height: 120,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    addPhotoText: {
        color: theme.colors.textSecondary,
        fontSize: 12,
        marginTop: 8,
    },
    photoPlaceholder: {
        width: 100,
        height: 120,
        backgroundColor: theme.colors.surface,
        borderRadius: 12,
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    // Measures
    measuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    measureItem: {
        width: '48%',
        backgroundColor: theme.colors.surface,
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    measureValue: {
        color: theme.colors.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    measureLabel: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
    logoutButton: {
        padding: theme.spacing.m,
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    logoutText: {
        color: theme.colors.error,
        fontSize: 16,
    },
    // Modals
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '80%',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.l,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    modalTitle: {
        color: theme.colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: theme.spacing.m,
    },
    modalInput: {
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        padding: theme.spacing.m,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginBottom: theme.spacing.l,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 16,
    },
    modalButtonCancel: {
        padding: theme.spacing.s,
    },
    modalButtonSave: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.s,
        paddingHorizontal: theme.spacing.m,
        borderRadius: 8,
    },
    // Objective Pill
    objectivePill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 20,
        marginTop: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    objectiveText: {
        color: theme.colors.text,
        fontSize: 14,
        fontWeight: '500',
    },
    // Bottom Sheet Modal
    bottomSheetOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'flex-end',
    },
    bottomSheetContent: {
        backgroundColor: theme.colors.surface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: theme.spacing.l,
        paddingBottom: 40,
        maxHeight: '80%',
    },
    bottomSheetTitle: {
        color: theme.colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 4,
        textAlign: 'center',
    },
    bottomSheetSubtitle: {
        color: theme.colors.textSecondary,
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 20,
    },
    objectiveOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    objectiveOptionSelected: {
        backgroundColor: 'rgba(204, 255, 0, 0.05)',
        borderRadius: 8,
        paddingHorizontal: 8,
        borderBottomWidth: 0,
    },
    objectiveOptionLabel: {
        color: theme.colors.text,
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2,
    },
    objectiveOptionDesc: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
    closeButton: {
        marginTop: 16,
        alignItems: 'center',
        padding: 12,
    },
    closeButtonText: {
        color: theme.colors.textSecondary,
        fontSize: 16,
    },
});
