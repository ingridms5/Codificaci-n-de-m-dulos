import React, { useContext } from "react";
import { Button, Text, View } from "react-native";
import { AuthContext } from "../../context/AuthContext";

export default function HomeScreen() {
  const { logout } = useContext(AuthContext);

  return (
    <View style={{ padding: 20 }}>
      <Text>Bienvenido!</Text>

      <Button title="Cerrar sesión" onPress={logout} />
    </View>
  );
}
