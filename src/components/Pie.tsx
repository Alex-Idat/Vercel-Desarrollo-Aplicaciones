import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colores, MARCA } from "../theme";

export default function Pie() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.pie, { paddingBottom: insets.bottom + 10 }]}>
      <Text style={styles.marca}>{MARCA}</Text>
      <Text style={styles.texto}>Internet de fibra óptica · © 2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pie: {
    backgroundColor: colores.primario,
    alignItems: "center",
    paddingTop: 12,
  },
  marca: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
  texto: {
    color: colores.textoSobreAzul,
    fontSize: 12,
    marginTop: 2,
  },
});
