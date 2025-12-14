import { default as DatePickerExpo, default as UniversalDatePicker } from "@/src/components/UniversalDatePicker";
import { AuthContext } from "@/src/context/AuthContext";
import { convertToISO } from "@/src/utils/convertDate";
import { validateCredentialsRegister } from "@/src/validateCredentials";
import { useNavigation } from "@react-navigation/native";
import React, { useContext, useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function RegisterScreen() {
  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [birthdate, setBirthdate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(false)

  const { register } = useContext(AuthContext);
  const handleRegister = async () => {
    const { valid, error } = validateCredentialsRegister({ fullname: name, email, password, birthdate });

    if (!valid && error) {
      Alert.alert(error)
      return
    }

    try {
      setLoading(true);
      const parseISO = convertToISO(birthdate)
       await register({ fullname: name, email, password, birthdate: parseISO });
     
        Alert.alert(
          "Usuario creado correctamente",
          "",
          [
            {
              text: "OK",
              onPress: () => navigation.navigate("Login"),
            },
          ],
          { cancelable: false }
        );

      

    } catch (err: any) {
      Alert.alert("Error", err.message || "Error al Registrar usuario");
    } finally {
      setLoading(false);
    }

  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.container}>
        <Text style={styles.title}>Crea tu cuenta</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.subtitle}>¿Ya estás registrado? Accede</Text>
        </TouchableOpacity>

        {/* Nombre */}
        <Text style={styles.label}>NOMBRE</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingrid Moncayo"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#9E9E9E"
        />

        {/* Correo */}
        <Text style={styles.label}>CORREO ELECTRÓNICO</Text>
        <TextInput
          style={styles.input}
          placeholder="hola@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholderTextColor="#9E9E9E"
        />

        {/* Clave */}
        <Text style={styles.label}>CLAVE</Text>
        <TextInput
          style={styles.input}
          placeholder="******"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#9E9E9E"
        />

        {/* Fecha nacimiento */}
        <Text style={styles.label}>FECHA DE NACIMIENTO</Text>

        {Platform.OS === "web" ?
          <UniversalDatePicker
            value={birthdate}
            onChange={(d) => setBirthdate(d)}
          />
          : <>

            <DatePickerExpo
              value={birthdate}
              onChange={(d) => setBirthdate(d)}
            />

          </>}




        {/* Botón */}
        <TouchableOpacity onPress={handleRegister} style={styles.button}>
          {
            loading ?
              <Text style={styles.buttonText}>Loading....</Text> :
              <Text style={styles.buttonText}>ingresar</Text>
          }
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 120,
    paddingHorizontal: 30,
    paddingBottom: 60,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
    color: "#333",
  },
  subtitle: {
    textAlign: "center",
    color: "#555",
    marginBottom: 50,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    letterSpacing: 1.5,
    color: "#555",
  },
  input: {
    backgroundColor: "#EAEAEA",
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 26,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#565656",
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
  webInput: {
    backgroundColor: "#EAEAEA",
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 26,
    fontSize: 16,
    width: "100%",
  },
});
