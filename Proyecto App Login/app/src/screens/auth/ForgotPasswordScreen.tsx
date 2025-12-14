import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function ForgotPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    console.log("Recuperación enviada:", email);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¿Has olvidado la contraseña?</Text>

      <Text style={styles.subtitle}>Nueva contraseña</Text>

      <View style={{ width: "100%" }}>
        <Text style={styles.label}>CORREO ELECTRÓNICO</Text>

        <TextInput
          style={styles.input}
          placeholder="hola@gmail.com"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>ingresar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 30,
    paddingTop: 140,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    color: "#333",
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: "#777",
    textAlign: "center",
    marginBottom: 50,
  },
  label: {
    color: "#555",
    fontWeight: "600",
    fontSize: 12,
    letterSpacing: 1,
    marginBottom: 8,
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 25,
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#555",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
