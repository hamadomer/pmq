import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import TabBar from "@/app/components/tabBar/tabBar";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function Reward() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    // Mock data
    const totalPoints = 150;
    const nextLevelPoints = 300;
    const actionsCompleted = 12;
    const totalActions = 20;

    const progressPoints = totalPoints / nextLevelPoints;
    const progressActions = actionsCompleted / totalActions;

    return (
        <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
            <ScrollView
                contentContainerStyle={{
                    paddingBottom: 100 + insets.bottom,
                    paddingHorizontal: 20,
                    paddingTop: 20,
                }}
                showsVerticalScrollIndicator={false}
            >
                {/* Points card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Points cumulés</Text>
                    <Text style={styles.cardSubtitle}>
                        {totalPoints} / {nextLevelPoints} points
                    </Text>

                    <View style={styles.progressBarBackground}>
                        <View
                            style={[
                                styles.progressBarFill,
                                {
                                    width: `${progressPoints * 100}%`,
                                    backgroundColor: "#12652a",
                                },
                            ]}
                        />
                    </View>

                    <Text style={styles.cardDetail}>Avance vers le prochain niveau</Text>
                </View>

                {/* Actions card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Actions réalisées</Text>
                    <Text style={styles.cardSubtitle}>
                        {actionsCompleted} / {totalActions} actions
                    </Text>

                    <View style={styles.progressBarBackground}>
                        <View
                            style={[
                                styles.progressBarFill,
                                {
                                    width: `${progressActions * 100}%`,
                                    backgroundColor: "#12652a",
                                },
                            ]}
                        />
                    </View>

                    <Text style={styles.cardDetail}>
                        Suivi de vos actions de prévention
                    </Text>
                </View>

                {/* Rewards */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Récompenses débloquées</Text>
                    <View style={styles.rewardRow}>
                        <Ionicons name="trophy-outline" size={28} color="#c72222" />
                        <Text style={styles.rewardText}>Réduction de 5€ obtenue</Text>
                    </View>
                    <View style={styles.rewardRow}>
                        <Ionicons name="trophy-outline" size={28} color="#c72222" />
                        <Text style={styles.rewardText}>Badge "Prévention 10 actions"</Text>
                    </View>
                </View>
            </ScrollView>

            {/* TabBar fixed at bottom */}
            <View style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
                <TabBar />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f8f9fa" },
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 4,
    },
    cardTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
    cardSubtitle: {
        fontSize: 16,
        fontWeight: "500",
        color: "#0b0101",
        marginTop: 4,
    },
    cardDetail: { fontSize: 12, color: "#666", marginTop: 8 },
    progressBarBackground: {
        width: "100%",
        height: 12,
        backgroundColor: "#e0e0e0",
        borderRadius: 8,
        marginTop: 12,
    },
    progressBarFill: {
        height: 12,
        borderRadius: 8,
    },
    rewardRow: { flexDirection: "row", alignItems: "center", marginTop: 12 },
    rewardText: { fontSize: 14, marginLeft: 12, color: "#0b0101" },
});