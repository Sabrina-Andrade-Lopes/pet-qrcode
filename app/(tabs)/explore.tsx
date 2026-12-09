import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "@/contexts/ThemeContext";

export default function ExploreScreen() {
  const { theme } = useAppTheme();

  const escuro = theme === "dark";

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: escuro ? "#151718" : "#FFFFFF",
    },

    titulo: {
      fontSize: 24,
      fontWeight: "bold",
      color: escuro ? "#F2F2F2" : "#222222",
    },

    texto: {
      marginTop: 10,
      fontSize: 16,
      color: escuro ? "#D0D0D0" : "#444444",
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Leitor de QR Code</Text>

      <Text style={styles.texto}>Em desenvolvimento...</Text>
    </View>
  );
}
