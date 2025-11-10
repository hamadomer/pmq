import React, {useState, useEffect} from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Platform,
    Modal,
    ActivityIndicator,
} from "react-native";
import {useRouter} from "expo-router";
import {Ionicons} from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import * as ImagePicker from "expo-image-picker";
import TabBar from "@/app/components/tabBar/tabBar";
import {SafeAreaView, useSafeAreaInsets} from "react-native-safe-area-context";

export default function Dashboard() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [loading, setLoading] = useState(false);
    const [showHello, setShowHello] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [showEcoCard, setShowEcoCard] = useState(true);

    useEffect(() => {
        (async () => {
            if (Platform.OS !== "web") {
                await ImagePicker.requestCameraPermissionsAsync();
                await ImagePicker.requestMediaLibraryPermissionsAsync();
            }
        })();
    }, []);

    const houseStatus = {alerts: 2, rooms: 5, lastCheck: "2023-10-15"};
    const upcomingAppointments = 3;
    const pendingActions = 4;
    const rewardsPoints = 150;

    const ecoTips = [
        "💧 Pense à couper l’eau quand tu te brosses les dents !",
        "🔌 Débranche tes appareils quand tu ne les utilises pas.",
        "🚶‍♂️ Privilégie la marche ou le vélo pour les petits trajets.",
        "🌿 Trie tes déchets pour réduire ton empreinte carbone.",
        "🛒 Prends un sac réutilisable pour tes courses !",
    ];
    const randomTip = ecoTips[Math.floor(Math.random() * ecoTips.length)];

    const handleImagePick = async (
        pickerFunction: () => Promise<ImagePicker.ImagePickerResult>
    ) => {
        setModalVisible(false);
        setLoading(true);
        setShowHello(false);

        const result = await pickerFunction();

        if (!result.canceled && result.assets?.length) {
            const uri = result.assets[0].uri;
            setLoading(false);
            // Navigation avec passage de l'image
            router.push({
                pathname: "/equipement", // ou "/equipements" si ta page s'appelle ainsi
                params: {newImage: encodeURIComponent(uri)},
            });
        } else {
            setLoading(false);
        }
    };

    const pickFromCamera = async () =>
        await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

    const pickFromGallery = async () =>
        await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: "#f8f9fa",
                paddingTop: insets.top,
            }}
        >
            <View style={{flex: 1, position: "relative"}}>
                {/* 🌿 Éco-Conseil du jour */}
                {showEcoCard && (
                    <View style={styles.ecoCardContainer}>
                        <View style={styles.ecoCard}>
                            <Ionicons name="leaf-outline" size={26} color="#2e7d32"/>
                            <View style={{marginLeft: 12, flex: 1}}>
                                <Text style={styles.ecoTitle}>Éco-Conseil du jour</Text>
                                <Text style={styles.ecoText}>{randomTip}</Text>
                            </View>
                            <TouchableOpacity onPress={() => setShowEcoCard(false)}>
                                <Ionicons name="close" size={20} color="#2e7d32"/>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                {/* ScrollView */}
                <ScrollView
                    contentContainerStyle={[
                        styles.scrollContent,
                        {paddingBottom: 120 + insets.bottom},
                    ]}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Overview Cards */}
                    <View style={styles.overviewContainer}>
                        <TouchableOpacity
                            style={styles.overviewCard}
                            onPress={() => router.push("/house")}
                        >
                            <AntDesign name="home" size={28} color="#c72222"/>
                            <View style={{marginLeft: 12, flex: 1}}>
                                <Text style={styles.cardSubtitle}>
                                    {houseStatus.alerts} alertes • {houseStatus.rooms} pièces
                                </Text>
                                <Text style={styles.cardDetail}>
                                    Dernière vérification: {houseStatus.lastCheck}
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.overviewCard}
                            onPress={() => router.push("/appointment")}
                        >
                            <Ionicons name="calendar-outline" size={28} color="#c72222"/>
                            <View style={{marginLeft: 12, flex: 1}}>
                                <Text style={styles.cardSubtitle}>
                                    {upcomingAppointments} prochains
                                </Text>
                                <Text style={styles.cardDetail}>
                                    Gérez vos rendez-vous prévention
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.overviewCard}
                            onPress={() => router.push("/action")}
                        >
                            <Ionicons name="list" size={28} color="#c72222"/>
                            <View style={{marginLeft: 12, flex: 1}}>
                                <Text style={styles.cardSubtitle}>{pendingActions} en attente</Text>
                                <Text style={styles.cardDetail}>
                                    Actions de prévention recommandées
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.overviewCard}
                            onPress={() => router.push("/historique")}
                        >
                            <Ionicons name="time-outline" size={28} color="#c72222"/>
                            <View style={{marginLeft: 12, flex: 1}}>
                                <Text style={styles.cardSubtitle}>Activités récentes</Text>
                                <Text style={styles.cardDetail}>
                                    Consultez vos actions passées
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.overviewCard}
                            onPress={() => router.push("/reward")}
                        >
                            <Ionicons name="trophy-outline" size={28} color="#c72222"/>
                            <View style={{marginLeft: 12, flex: 1}}>
                                <Text style={styles.cardSubtitle}>{rewardsPoints} points</Text>
                                <Text style={styles.cardDetail}>
                                    Échangez vos points fidélité
                                </Text>
                            </View>
                        </TouchableOpacity>


                    </View>

                    <View style={styles.quickActions}>
                        <View style={styles.actionsRow}>
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => setModalVisible(true)}
                            >
                                <Ionicons name="camera-outline" size={24} color="#fff"/>
                                <Text style={styles.actionText}>Vérifier l'équipement</Text>
                            </TouchableOpacity>
                        </View>

                        {loading && (
                            <View style={styles.previewContainer}>
                                <ActivityIndicator size="large" color="#c72222"/>
                            </View>
                        )}
                        {showHello && (
                            <View style={styles.previewContainer}>
                                <Text style={{fontSize: 18, fontWeight: "600"}}>Hello</Text>
                            </View>
                        )}
                    </View>
                </ScrollView>
            </View>

            {/* Modal */}
            <Modal
                animationType="slide"
                transparent
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPressOut={() => setModalVisible(false)}
                >
                    <View style={styles.modalContainer}>
                        <Text style={styles.modalTitle}>Choisir une option</Text>
                        <TouchableOpacity
                            style={styles.modalButton}
                            onPress={() => handleImagePick(pickFromCamera)}
                        >
                            <Ionicons name="camera-outline" size={24} color="#c72222"/>
                            <Text style={styles.modalButtonText}>Prendre une photo</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.modalButton}
                            onPress={() => handleImagePick(pickFromGallery)}
                        >
                            <Ionicons name="images-outline" size={24} color="#c72222"/>
                            <Text style={styles.modalButtonText}>Choisir depuis la galerie</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.modalButton, {backgroundColor: "#ddd"}]}
                            onPress={() => setModalVisible(false)}
                        >
                            <Text style={[styles.modalButtonText, {color: "#333"}]}>Annuler</Text>
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </Modal>

            {/* Fixed TabBar */}
            <View style={{position: "absolute", bottom: insets.bottom, left: 0, right: 0}}>
                <TabBar/>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, backgroundColor: "#f8f9fa"},
    ecoCardContainer: {
        alignItems: "center",
        marginTop: 20,
        paddingHorizontal: 20,
    },

    ecoCard: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#E8F5E9",
        borderRadius: 12,
        padding: 20,
        width: "100%",
        maxWidth: 400,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 3,
    },
    ecoCardAbsolute: {
        left: 20,
        right: 20,
        backgroundColor: "#E8F5E9",
        borderRadius: 12,
        padding: 30,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 1},
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 3,
        zIndex: 10,
    },
    ecoTitle: {fontSize: 15, fontWeight: "700", color: "#2e7d32", marginBottom: 4},
    ecoText: {fontSize: 13, color: "#2e7d32"},

    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 100,
    },
    overviewContainer: {marginBottom: 30},
    overviewCard: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardSubtitle: {fontSize: 14, color: "#0b0101"},
    cardDetail: {fontSize: 12, color: "#666"},
    quickActions: {marginBottom: 20},
    actionsRow: {flexDirection: "row", justifyContent: "space-between"},
    actionButton: {
        backgroundColor: "#c72222",
        borderRadius: 12,
        padding: 16,
        alignItems: "center",
        flex: 1,
        marginHorizontal: 4,
        shadowColor: "#000",
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        flexDirection: "row",
        justifyContent: "center",
    },
    actionText: {color: "#fff", fontSize: 14, fontWeight: "500", marginLeft: 8},
    previewContainer: {alignItems: "center", marginTop: 20},
    modalOverlay: {flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.4)"},
    modalContainer: {
        backgroundColor: "#fff",
        padding: 20,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    modalTitle: {fontSize: 18, fontWeight: "600", marginBottom: 12},
    modalButton: {
        flexDirection: "row",
        alignItems: "center",
        padding: 14,
        marginVertical: 6,
        borderRadius: 12,
        backgroundColor: "#f5f5f5",
    },
    modalButtonText: {fontSize: 16, fontWeight: "500", marginLeft: 12, color: "#c72222"},
});