import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    ScrollView,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import TabBar from "@/app/components/tabBar/tabBar";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const tasks = [
    { id: 1, name: "Nettoyer la gouttière" },
    { id: 2, name: "Réparer la clôture" },
    { id: 3, name: "Couper du bois" },
    { id: 4, name: "Vérifier la toiture" },
];

const days = ["2025-11-10", "2025-11-11", "2025-11-12", "2025-11-13"];
const slots = {
    "2025-11-10": ["08:00", "10:00", "14:00"],
    "2025-11-11": ["09:00", "13:00", "16:00"],
    "2025-11-12": ["08:30", "11:00", "15:30"],
    "2025-11-13": ["09:00", "12:00", "14:00"],
};

export default function Actions() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [activeTab, setActiveTab] = useState("mes");
    const [actions, setActions] = useState([
        { id: "1", title: "Nettoyer la gouttière", date: "2025-11-10", hour: "08:00" },
        { id: "2", title: "Réparer la clôture", date: "2025-11-12", hour: "11:00" },
    ]);

    const [selectedTask, setSelectedTask] = useState(null);
    const [selectedDay, setSelectedDay] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState(null);

    const handleSave = () => {
        if (!selectedTask || !selectedDay || !selectedSlot) {
            Alert.alert("Erreur", "Veuillez sélectionner tâche, jour et créneau.");
            return;
        }
        const newAction = {
            id: Date.now().toString(),
            title: selectedTask.name,
            date: selectedDay,
            hour: selectedSlot,
        };
        setActions([newAction, ...actions]);
        setSelectedTask(null);
        setSelectedDay(null);
        setSelectedSlot(null);
        setActiveTab("mes");
    };

    const handleDelete = (id) => {
        Alert.alert("Supprimer", "Êtes-vous sûr de vouloir supprimer cette action ?", [
            { text: "Annuler", style: "cancel" },
            {
                text: "Supprimer",
                style: "destructive",
                onPress: () => setActions(actions.filter((a) => a.id !== id)),
            },
        ]);
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Ionicons name="construct-outline" size={28} color="#000000" />
            <View style={styles.cardText}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>
                    {item.date} à {item.hour}
                </Text>
            </View>
            <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
                <Ionicons name="trash-outline" size={20} color="#ff6b6b" />
            </TouchableOpacity>
        </View>
    );

    const isButtonActive = selectedTask && selectedDay && selectedSlot;

    return (
        <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
            {/* Tabs */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tabButton, activeTab === "mes" && styles.tabActive]}
                    onPress={() => setActiveTab("mes")}
                >
                    <Text style={[styles.tabText, activeTab === "mes" && styles.tabTextActive]}>
                        Mes Actions
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tabButton, activeTab === "ajouter" && styles.tabActive]}
                    onPress={() => setActiveTab("ajouter")}
                >
                    <Text style={[styles.tabText, activeTab === "ajouter" && styles.tabTextActive]}>
                        Ajouter Action
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Contenu */}
            {activeTab === "mes" ? (
                <FlatList
                    data={actions}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={[
                        styles.listContent,
                        { paddingBottom: 120 + insets.bottom },
                    ]}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Ionicons name="construct-outline" size={64} color="#ccc" />
                            <Text style={styles.emptyText}>Aucune action prévue</Text>
                            <Text style={styles.emptySubtext}>Ajoutez-en une pour commencer</Text>
                        </View>
                    }
                />
            ) : (
                <ScrollView
                    style={styles.formContainer}
                    contentContainerStyle={{
                        paddingBottom: 120 + insets.bottom,
                    }}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.label}>Tâche</Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={{ marginBottom: 10 }}
                    >
                        {tasks.map((t) => (
                            <TouchableOpacity
                                key={t.id}
                                style={[
                                    styles.optionCard,
                                    selectedTask?.id === t.id && styles.optionCardSelected,
                                ]}
                                onPress={() => setSelectedTask(t)}
                            >
                                <Text
                                    style={[
                                        styles.optionText,
                                        selectedTask?.id === t.id && { color: "black" },
                                    ]}
                                >
                                    {t.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <Text style={styles.label}>Jour</Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={{ marginBottom: 10 }}
                    >
                        {days.map((d) => (
                            <TouchableOpacity
                                key={d}
                                style={[styles.optionCard, selectedDay === d && styles.optionCardSelected]}
                                onPress={() => {
                                    setSelectedDay(d);
                                    setSelectedSlot(null);
                                }}
                            >
                                <Text
                                    style={[styles.optionText, selectedDay === d && { color: "black" }]}
                                >
                                    {d}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <Text style={styles.label}>Créneau horaire</Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={{ marginBottom: 20 }}
                    >
                        {selectedDay &&
                            slots[selectedDay].map((s) => (
                                <TouchableOpacity
                                    key={s}
                                    style={[styles.optionCard, selectedSlot === s && styles.optionCardSelected]}
                                    onPress={() => setSelectedSlot(s)}
                                >
                                    <Text
                                        style={[styles.optionText, selectedSlot === s && { color: "black" }]}
                                    >
                                        {s}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                    </ScrollView>

                    <TouchableOpacity
                        style={[
                            styles.confirmButton,
                            !isButtonActive && styles.confirmButtonDisabled,
                        ]}
                        disabled={!isButtonActive}
                        onPress={handleSave}
                    >
                        <Text style={styles.confirmText}>Confirmer Action</Text>
                    </TouchableOpacity>
                </ScrollView>
            )}

            {/* Fixed TabBar at bottom with safe-area padding */}
            <View style={{ position: "absolute", bottom: insets.bottom, left: 0, right: 0 }}>
                <TabBar />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f8f9fa" },
    tabContainer: {
        flexDirection: "row",
        backgroundColor: "#fff",
        marginHorizontal: 20,
        borderRadius: 12,
        marginBottom: 12,
        overflow: "hidden",
    },
    tabButton: { flex: 1, paddingVertical: 12, alignItems: "center" },
    tabActive: { borderBottomWidth: 2, borderBottomColor: "#c72222" },
    tabText: { fontSize: 16, color: "#0b0101", fontWeight: "400", marginTop: 4 },
    tabTextActive: { color: "#c72222" },
    listContent: { paddingHorizontal: 20 },
    card: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "white",
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardText: { flex: 1, marginLeft: 12 },
    title: { fontSize: 16, fontWeight: "600", color: "#333" },
    subtitle: { fontSize: 14, color: "#666", marginTop: 4 },
    deleteButton: { padding: 8 },
    emptyState: { alignItems: "center", justifyContent: "center", paddingVertical: 50 },
    emptyText: { fontSize: 18, fontWeight: "600", color: "#666", marginTop: 16 },
    emptySubtext: { fontSize: 14, color: "#999", marginTop: 4 },
    formContainer: { paddingHorizontal: 20, marginTop: 10 },
    label: { fontWeight: "600", fontSize: 16, marginBottom: 6 },
    optionCard: {
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: "#fff",
        borderRadius: 12,
        marginRight: 10,
        borderWidth: 1,
        borderColor: "#ddd",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    optionCardSelected: {
        backgroundColor: "rgba(199, 34, 34, 0.1)",
        borderColor: "#c72222",
        shadowColor: "#c72222",
        shadowOpacity: 0.15,
    },
    optionText: { color: "#333", fontWeight: "500" },
    confirmButton: {
        backgroundColor: "#c72222",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 10,
    },
    confirmButtonDisabled: { backgroundColor: "#bbb" },
    confirmText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
