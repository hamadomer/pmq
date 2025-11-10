import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { useRouter, usePathname } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TabBar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const insets = useSafeAreaInsets();

    const tabs = [
        { name: "Accueil", icon: "home-outline", route: "/dashboard" },
        { name: "RDV", icon: "calendar-outline", route: "/appointment" },
        { name: "Equipements", icon: "briefcase-outline", route: "/equipement" },
        { name: "Actions", icon: "checkmark-circle-outline", route: "/action" },
        { name: "Historique", icon: "time-outline", route: "/historique" },
    ];

    return (
        <View style={[styles.tabBar, { paddingBottom: 5 }]}>
            {tabs.map((tab) => {
                const isActive = pathname === tab.route;
                const color = isActive ? "#999" : "#0b0101"; // gris si actif

                return (
                    <TouchableOpacity
                        key={tab.route}
                        style={styles.tabButton}
                        onPress={() => !isActive && router.push(tab.route)}
                        disabled={isActive} // désactive le bouton actif
                        activeOpacity={0.7}
                    >
                        <Ionicons name={tab.icon} size={24} color={color} />
                        <Text style={[styles.tabText, { color }]}>{tab.name}</Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderTopColor: "#e0e0e0",
        paddingVertical: 5,
        paddingBottom: 12,
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 0,
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
    },
    tabButton: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 8,
    },
    tabText: {
        fontSize: 12,
        fontWeight: "500",
        marginTop: 4,
    },
});

export default TabBar;
