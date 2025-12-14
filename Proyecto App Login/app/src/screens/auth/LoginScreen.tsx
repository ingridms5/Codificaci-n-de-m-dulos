import { AuthContext } from "@/src/context/AuthContext";
import { validateCredentialsLogin } from "@/src/validateCredentials";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

export default function LoginScreen() {
    const navigation = useNavigation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [Loading, setLoading] = useState(false)


    const { login } = useContext(AuthContext);

    const handleLogin = async () => {

        const isValid = validateCredentialsLogin(email, password);
 
        if (!isValid) {
            Alert.alert("Datos inválidos");
            return
        }

        try {
            setLoading(true);
            console.log("antes de login function ",email,password)
            await login(email, password);
        } catch (err: any) {
            Alert.alert("Error", err.message || "Error al iniciar sesión");
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Inicia sesión</Text>
            <Text style={styles.subtitle}>Inicia sesión para continuar</Text>

            <Text style={styles.label}>CORREO ELECTRÓNICO</Text>
            <TextInput
                style={styles.input}
                placeholder="hola@gmail.com"
                value={email}
                onChangeText={setEmail}
                placeholderTextColor="#A8A8A8"
            />

            <Text style={styles.label}>CLAVE</Text>
            <TextInput
                style={styles.input}
                placeholder="******"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                placeholderTextColor="#A8A8A8"
            />

            <TouchableOpacity onPress={handleLogin} style={styles.btn}>
                {Loading ?
                    <Text style={styles.btnText}>Loading...</Text>
                    : <Text style={styles.btnText}>ingresar</Text>
                }
            </TouchableOpacity>

            <View style={styles.linkContainer}>
                <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
                    <Text style={styles.linkText}>Olvidé mi contraseña</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate("Register")}>
                    <Text style={styles.linkText}>Registrarme</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 30,
        justifyContent: "center",
        backgroundColor: "#fff",
    },
    title: {
        fontSize: 32,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 10,
    },
    subtitle: {
        textAlign: "center",
        color: "#8E8E8E",
        marginBottom: 40,
        fontSize: 16,
    },
    label: {
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 6,
        marginTop: 12,
        color: "#2A2A2A",
    },
    input: {
        backgroundColor: "#F1F1F1",
        padding: 14,
        borderRadius: 10,
        fontSize: 15,
        marginBottom: 8,
    },
    btn: {
        backgroundColor: "#4A4A4A",
        paddingVertical: 15,
        borderRadius: 10,
        marginTop: 20,
    },
    btnText: {
        textAlign: "center",
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    linkContainer: {
        marginTop: 20,
        alignItems: "center",
    },
    linkText: {
        color: "#4A4A4A",
        fontSize: 15,
        marginTop: 8,
    },
});
