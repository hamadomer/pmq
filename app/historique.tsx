import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import TabBar from "@/app/components/tabBar/tabBar";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

const historiqueData = [
    { id: "1", equipment: "Chaudière", action: "Remplacement filtre", date: "2025-01-12", status: "Fait" },
    { id: "2", equipment: "Pompe à chaleur", action: "Nettoyage échangeur", date: "2025-03-05", status: "Fait" },
    { id: "3", equipment: "Chaudière", action: "Vérification générale", date: "2025-06-15", status: "Fait" },
    { id: "4", equipment: "Pompe à chaleur", action: "Test de performance", date: "2025-07-10", status: "Fait" },
    { id: "5", equipment: "Chaudière", action: "Réglage pression", date: "2025-09-20", status: "À faire" },
    { id: "6", equipment: "Pompe à chaleur", action: "Changement fluide", date: "2025-11-10", status: "À faire" },
];

const statusColors = {
    Fait: "#2e7d32",
    "À faire": "#c72222",
    "En cours": "#f39c12",
};

export default function HistoriqueTimelineCard() {
    const insets = useSafeAreaInsets();

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#f0f2f5", paddingTop: insets.top }}>
            <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 80 + insets.bottom }}>
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Historique des Équipements</Text>

                    <View style={styles.timelineContainer}>
                        {/* Vertical Line */}
                        <View style={styles.verticalLine} />

                        {historiqueData.map((item) => (
                            <View key={item.id} style={styles.timelineItem}>
                                <View style={styles.dotContainer}>
                                    <View style={[styles.dot, { backgroundColor: statusColors[item.status] }]} />
                                </View>

                                <View style={styles.content}>
                                    <View style={styles.headerRow}>
                                        <Text style={styles.date}>{item.date}</Text>
                                        <Text style={[styles.status, { color: statusColors[item.status] }]}>{item.status}</Text>
                                    </View>
                                    <Text style={styles.action}>{item.action}</Text>
                                    <Text style={styles.equipment}>Équipement: {item.equipment}</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* TabBar fixed at the bottom */}
            <View style={{ position: "absolute", bottom: insets.bottom, left: 0, right: 0 }}>
                <TabBar />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#333",
        marginBottom: 20,
    },
    timelineContainer: {
        position: "relative",
        paddingLeft: 20,
    },
    verticalLine: {
        position: "absolute",
        left: 15,
        top: 0,
        bottom: 0,
        width: 2,
        backgroundColor: "#ccc",
    },
    timelineItem: {
        flexDirection: "row",
        marginBottom: 30,
        alignItems: "flex-start",
    },
    dotContainer: {
        width: 30,
        alignItems: "center",
    },
    dot: {
        width: 16,
        height: 16,
        borderRadius: 8,
        zIndex: 2,
    },
    content: {
        flex: 1,
        marginLeft: 16,
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 4,
    },
    date: { fontSize: 14, color: "#999" },
    status: { fontSize: 14, fontWeight: "700" },
    action: { fontSize: 16, fontWeight: "600", color: "#333" },
    equipment: { fontSize: 14, color: "#555", marginTop: 2 },
});