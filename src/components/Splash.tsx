import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { colores, MARCA } from "../theme";

type Props = {
  onFinish: () => void;
};

export default function Splash({ onFinish }: Props) {
  const opacidad = useRef(new Animated.Value(0)).current;
  const progreso = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animacion = Animated.sequence([
      Animated.timing(opacidad, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(progreso, {
        toValue: 1,
        duration: 4500,
        useNativeDriver: false,
      }),
      Animated.timing(opacidad, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]);
    animacion.start(({ finished }) => {
      if (finished) onFinish();
    });
    return () => animacion.stop();
  }, []);

  const ancho = progreso.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <Animated.View style={[styles.contenedor, { opacity: opacidad }]}>
      <View style={styles.centro}>
        <View style={styles.circulo}>
          <Ionicons name="wifi" size={64} color={colores.primario} />
        </View>
        <Text style={styles.marca}>{MARCA}</Text>
        <Text style={styles.lema}>Internet de alta velocidad</Text>
      </View>

      <View style={styles.barraContenedor}>
        <View style={styles.barraFondo}>
          <Animated.View style={[styles.barra, { width: ancho }]} />
        </View>
        <Text style={styles.cargando}>Cargando...</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colores.primario,
    zIndex: 999,
    elevation: 999,
    justifyContent: "center",
    alignItems: "center",
  },
  centro: { alignItems: "center" },
  circulo: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  marca: { color: "white", fontSize: 36, fontWeight: "bold", marginTop: 20 },
  lema: { color: colores.textoSobreAzul, fontSize: 16, marginTop: 6 },
  barraContenedor: {
    position: "absolute",
    bottom: 70,
    width: "70%",
    alignItems: "center",
  },
  barraFondo: {
    width: "100%",
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.25)",
    overflow: "hidden",
  },
  barra: { height: "100%", backgroundColor: "white", borderRadius: 3 },
  cargando: { color: colores.textoSobreAzul, fontSize: 13, marginTop: 10 },
});
