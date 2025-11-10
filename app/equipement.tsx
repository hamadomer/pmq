import React, {useEffect, useState} from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    Dimensions,
    Modal,
    ScrollView,
} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import TabBar from "@/app/components/tabBar/tabBar";
import {SafeAreaView, useSafeAreaInsets} from "react-native-safe-area-context";
import {useLocalSearchParams} from "expo-router";

const screenWidth = Dimensions.get("window").width;

const initialEquipments = [
    {id: "1", name: "Chaudière", status: "À jour", photo: require("../assets/chaudiere.jpeg")},
    {id: "2", name: "Pompe à chaleur", status: "À faire", photo: require("../assets/pompe_chaleur.jpg")},
    {id: "3", name: "Détecteur de fumée", status: "À planifier", photo: require("../assets/detecteur_fumee.png")},
    {id: "4", name: "Climatisation", status: "À jour", photo: require("../assets/climatisation.jpeg")},
];

const statusColors = {
    "À jour": "#2e7d32",
    "À faire": "#c72222",
    "À planifier": "#f39c12",
};

// ✅ Exemple de données détaillées
const detailedEquipmentData = {
    equipment: {
        type: "Chaudière au fioul",
        brand: "Viessmann",
        model: "Vitola 200",
        technology: "Fioul domestique",
        serial_number: "SN2017836752",
        installation_location: "Sous-sol",
        country_of_origin: "Allemagne",
        manufacturer: {
            name: "Groupe Viessmann",
            address: "Viessmannstrasse 1, Allendorf, Allemagne",
            website: "https://www.viessmann.com",
        },
    },
    maintenance_needs: {
        mensuel: [
            "Vérifier les fuites de fioul",
            "Inspecter et nettoyer les filtres",
            "Surveiller la température des gaz de combustion",
        ],
        trimestriel: [
            "Lubrifier les pompes de circulation",
            "Vérifier et ajuster le fonctionnement du brûleur",
            "Tester les dispositifs de sécurité et de régulation",
        ],
        annuel: [
            "Nettoyage complet de la chaudière",
            "Remplacer la buse de pulvérisation",
            "Inspection professionnelle de la chambre de combustion et de l’échangeur de chaleur",
        ],
    },
    maintenance_cycle: {
        frequency: "Dépend de l’utilisation",
        recommended_by: "fabricant",
        next_due: {
            mensuel: "2023-11-01",
            trimestriel: "2023-12-15",
            annuel: "2024-10-05",
        },
    },
    artisan_recommande: {
        metier: "Chauffagiste",
        certification_requise: "Technicien CVC certifié",
        zone_intervention: "Zone locale dans un rayon de 50 km",
        exemples_partenaires: [
            "Solutions Chauffage ABC",
            "Chaleur & Énergie Fiables",
        ],
    },
};

export default function Equipment() {
    const params = useLocalSearchParams<{ newImage?: string }>();
    const [equipments, setEquipments] = useState(initialEquipments);
    const [filterStatus, setFilterStatus] = useState<string | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [pendingEquipment, setPendingEquipment] = useState<any>(null);
    const insets = useSafeAreaInsets();

    // Lorsqu’une nouvelle image arrive
    useEffect(() => {
        if (params.newImage) {
            let uri = params.newImage;
            try {
                uri = decodeURIComponent(params.newImage);
            } catch (e) {
                console.warn("Impossible de décoder l’image :", e);
            }
            if (!uri.startsWith("file://") && !uri.startsWith("http")) uri = "file://" + uri;

            const newEquip = {
                id: Date.now().toString(),
                name: "Chaudière Viessmann",
                status: "À faire",
                photo: {uri},
                details: detailedEquipmentData,
            };
            setPendingEquipment(newEquip);
            setShowModal(true);
        }
    }, [params.newImage]);

    const handleValidate = () => {
        if (pendingEquipment) setEquipments((prev) => [pendingEquipment, ...prev]);
        setPendingEquipment(null);
        setShowModal(false);
    };

    const handleCancel = () => {
        setPendingEquipment(null);
        setShowModal(false);
    };

    const filteredEquipments = filterStatus
        ? equipments.filter((eq) => eq.status === filterStatus)
        : equipments;

    const renderItem = ({item}) => {
        const details = item.details?.equipment;

        return (
            <View style={styles.card}>
                <Image source={item.photo} style={styles.image} resizeMode="cover"/>
                <View style={styles.info}>
                    <Text style={styles.name}>{item.name}</Text>
                    <View style={[styles.statusBadge, {backgroundColor: statusColors[item.status]}]}>
                        <Text style={styles.statusText}>{item.status}</Text>
                    </View>

                    {details && (
                        <View style={styles.extraInfo}>
                            <Text style={styles.detailText}><Text style={styles.detailLabel}>Type:</Text> {details.type}
                            </Text>
                            <Text style={styles.detailText}><Text
                                style={styles.detailLabel}>Marque:</Text> {details.brand}</Text>
                            <Text style={styles.detailText}><Text
                                style={styles.detailLabel}>Modèle:</Text> {details.model}</Text>
                            <Text style={styles.detailText}><Text
                                style={styles.detailLabel}>Technologie:</Text> {details.technology}</Text>
                            <Text style={styles.detailText}><Text
                                style={styles.detailLabel}>S/N:</Text> {details.serial_number}</Text>
                            <Text style={styles.detailText}><Text
                                style={styles.detailLabel}>Installation:</Text> {details.installation_location}</Text>
                            <Text style={styles.detailText}><Text
                                style={styles.detailLabel}>Pays:</Text> {details.country_of_origin}</Text>
                            <Text style={styles.detailText}><Text
                                style={styles.detailLabel}>Fabricant:</Text> {details.manufacturer.name}</Text>
                        </View>
                    )}
                </View>
            </View>
        );
    };

    const filterOptions = ["Tous", "À jour", "À faire", "À planifier"];

    return (
        <SafeAreaView style={{flex: 1, backgroundColor: "#f8f9fa", paddingTop: insets.top}}>
            {/* Filtres */}
            <View style={styles.tabContainer}>
                {filterOptions.map((status) => {
                    const isActive = filterStatus === status || (status === "Tous" && !filterStatus);
                    const activeColor = statusColors[status] || "#c72222";
                    return (
                        <TouchableOpacity
                            key={status}
                            style={[styles.tabButton, isActive && {borderColor: activeColor, borderBottomWidth: 3}]}
                            onPress={() => setFilterStatus(status === "Tous" ? null : status)}
                        >
                            <Text style={[styles.tabText, isActive && {color: activeColor}]}>{status}</Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* Liste équipements */}
            <FlatList
                data={filteredEquipments}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{paddingBottom: 120, paddingTop: 10}}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="home-outline" size={64} color="#ccc"/>
                        <Text style={styles.emptyText}>Aucun équipement</Text>
                        <Text style={styles.emptySubtext}>Aucun équipement ne correspond au filtre</Text>
                    </View>
                }
            />

            {/* Modal détails */}
            <Modal visible={showModal} animationType="slide" transparent>
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Détails de l’équipement</Text>
                        <ScrollView style={{maxHeight: "75%"}}>
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Informations générales</Text>
                                {Object.entries(detailedEquipmentData.equipment).map(([key, value]) => {
                                    if (typeof value === "object") {
                                        return (
                                            <View key={key} style={{marginBottom: 8}}>
                                                <Text style={styles.itemLabel}>{key}</Text>
                                                {Object.entries(value).map(([subKey, subValue]) => (
                                                    <Text key={subKey} style={styles.itemValue}>
                                                        {subKey}: {subValue}
                                                    </Text>
                                                ))}
                                            </View>
                                        );
                                    }
                                    return (
                                        <Text key={key} style={styles.itemValue}>
                                            {key}: {value}
                                        </Text>
                                    );
                                })}
                            </View>

                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>Maintenance</Text>
                                {Object.entries(detailedEquipmentData.maintenance_needs).map(([freq, tasks]) => (
                                    <View key={freq} style={{marginBottom: 8}}>
                                        <Text style={styles.itemLabel}>{freq}</Text>
                                        {(tasks as string[]).map((t, i) => (
                                            <Text key={i} style={styles.itemValue}>• {t}</Text>
                                        ))}
                                    </View>
                                ))}
                            </View>
                        </ScrollView>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={handleCancel}>
                                <Text style={styles.btnText}>Annuler</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, styles.validateBtn]} onPress={handleValidate}>
                                <Text style={[styles.btnText, {color: "#fff"}]}>Valider</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* TabBar */}
            <View style={{position: "absolute", bottom: insets.bottom, left: 0, right: 0}}>
                <TabBar/>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, backgroundColor: "#f8f9fa"},
    tabContainer: {
        flexDirection: "row",
        marginHorizontal: 20,
        backgroundColor: "#fff",
        borderRadius: 12,
        marginBottom: 12,
        overflow: "hidden",
    },
    tabButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: "center",
        borderBottomWidth: 2,
        borderColor: "transparent",
    },
    tabText: {fontSize: 16, color: "#333", fontWeight: "500"},
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        marginBottom: 16,
        marginHorizontal: 20,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    image: {width: screenWidth - 40, height: 200},
    info: {padding: 12},
    name: {fontSize: 18, fontWeight: "700", color: "#333", marginBottom: 6},
    statusBadge: {paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14, alignSelf: "flex-start"},
    statusText: {color: "#fff", fontWeight: "700", fontSize: 14},
    extraInfo: {marginTop: 10},
    detailText: {fontSize: 14, color: "#555", marginTop: 2},
    detailLabel: {fontWeight: "600", color: "#333"},
    emptyState: {alignItems: "center", justifyContent: "center", paddingVertical: 50},
    emptyText: {fontSize: 18, fontWeight: "600", color: "#666", marginTop: 16},
    emptySubtext: {fontSize: 14, color: "#999", marginTop: 4},

    modalContainer: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    modalContent: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        width: "100%",
        maxHeight: "90%",
    },
    modalTitle: {fontSize: 20, fontWeight: "700", marginBottom: 12, textAlign: "center"},
    section: {marginBottom: 16},
    sectionTitle: {fontWeight: "700", fontSize: 16, marginBottom: 8},
    itemLabel: {fontWeight: "600", textTransform: "capitalize"},
    itemValue: {fontSize: 14, color: "#444", marginLeft: 10},
    modalButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 16,
    },
    btn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",
        marginHorizontal: 5,
    },
    cancelBtn: {
        backgroundColor: "#ddd",
    },
    validateBtn: {
        backgroundColor: "#2e7d32",
    },
    btnText: {fontWeight: "600"},
});
