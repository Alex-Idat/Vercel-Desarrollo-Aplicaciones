import { Ionicons } from "@expo/vector-icons";
import {
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Pie from "../../components/Pie";
import { colores, MARCA } from "../../theme";

const CONTACTOS = {
  soporte: "999111222",
  atencion: "999333444",
  correo: "atencion@fiberplus.com",
  horario: "Lunes a domingo, 8:00 a. m. a 10:00 p. m.",
};

function FilaContacto({
  icono,
  titulo,
  dato,
  onPress,
}: {
  icono: keyof typeof Ionicons.glyphMap;
  titulo: string;
  dato: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.fila} onPress={onPress}>
      <View style={styles.icono}>
        <Ionicons name={icono} size={24} color="white" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.filaTitulo}>{titulo}</Text>
        <Text style={styles.filaDato}>{dato}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colores.textoSuave} />
    </TouchableOpacity>
  );
}

export default function Contactos() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.titulo}>¿Necesitas ayuda?</Text>
        <Text style={styles.subtitulo}>{CONTACTOS.horario}</Text>

        <FilaContacto
          icono="construct-outline"
          titulo="Soporte técnico"
          dato={CONTACTOS.soporte}
          onPress={() => Linking.openURL(`tel:${CONTACTOS.soporte}`)}
        />
        <FilaContacto
          icono="headset-outline"
          titulo="Atención al cliente"
          dato={CONTACTOS.atencion}
          onPress={() => Linking.openURL(`tel:${CONTACTOS.atencion}`)}
        />
        <FilaContacto
          icono="mail-outline"
          titulo="Correo"
          dato={CONTACTOS.correo}
          onPress={() => Linking.openURL(`mailto:${CONTACTOS.correo}`)}
        />

        <View style={styles.qrCard}>
          <Text style={styles.qrTitulo}>Paga tu servicio</Text>
          <View style={styles.qrCaja}>
            <Ionicons name="qr-code-outline" size={170} color={colores.texto} />
          </View>
          <Text style={styles.qrTexto}>
            Escanea el código desde tu app de pagos
          </Text>
          <Text style={styles.qrAviso}>Código de ejemplo · no funcional</Text>
          <Text style={styles.qrMarca}>{MARCA}</Text>
        </View>
      </ScrollView>
      <Pie />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colores.fondo },
  titulo: { fontSize: 24, fontWeight: "bold", color: colores.primario },
  subtitulo: {
    fontSize: 14,
    color: colores.textoSuave,
    marginBottom: 16,
    marginTop: 2,
  },
  fila: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colores.fondoSuave,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  icono: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colores.primario,
    alignItems: "center",
    justifyContent: "center",
  },
  filaTitulo: { fontSize: 15, fontWeight: "bold", color: colores.texto },
  filaDato: { fontSize: 14, color: colores.acento, marginTop: 2 },
  qrCard: {
    alignItems: "center",
    backgroundColor: colores.fondo,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 14,
    padding: 18,
    marginTop: 12,
  },
  qrTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: colores.primario,
    marginBottom: 12,
  },
  qrCaja: {
    borderWidth: 2,
    borderColor: colores.primario,
    borderRadius: 14,
    padding: 12,
    backgroundColor: "white",
  },
  qrTexto: {
    fontSize: 14,
    color: colores.texto,
    marginTop: 12,
    textAlign: "center",
  },
  qrAviso: { fontSize: 12, color: colores.textoSuave, marginTop: 4 },
  qrMarca: {
    fontSize: 13,
    fontWeight: "bold",
    color: colores.primario,
    marginTop: 8,
  },
});
