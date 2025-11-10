import {Text, View, TextInput, TouchableOpacity, StyleSheet, Image, ScrollView} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
// eslint-disable-next-line import/no-unresolved
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";


export default function LoginScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const handleLogin = () => {
        router.push('/dashboard');

    };
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#f8f9fa", paddingTop: insets.top }}>
            <ScrollView contentContainerStyle={{ paddingBottom: 80 + insets.bottom, paddingHorizontal: 20 }}>
     <View>
        <View style={styles.container}>

            {/* Main Content */}
            <View style={styles.content}>


                        <Image source={require('../assets/MAIF.png')} style={styles.image} />
                <Text style={[styles.cardDescription, { marginBottom: 20 }]}>
                    Mon assistant Prévention
                </Text>


                <View style={styles.card}>

                    <TextInput
                        style={styles.input}
                        placeholder="Numéro de sociétaire"
                        keyboardType="text"
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Mot de passe"
                        secureTextEntry={true}
                    />

                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleLogin}
                    >
                        <Text style={styles.buttonText}>Se connecter</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
     </View>
                </ScrollView>
            </SafeAreaView>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        paddingTop: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 8,
        width: '90%',
        maxWidth: 350,
    },
    icon: {
        marginBottom: 16,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        width: '100%',
        height: 50,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
        marginBottom: 15,
        fontSize: 16,
        color: '#333',
        backgroundColor: '#f9f9f9',
    },
    button: {
        backgroundColor: '#c72222',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
    image: {
        width: 200,
        height: 120,
        resizeMode: 'contain',
        marginBottom: 7,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#333',
        marginBottom: 8,
        textAlign: 'center',
    },
    cardDescription: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 20,
    },
    buttonIcon: {
        marginRight: 8,
    },
});