import { ScrollView, StyleSheet, Text, View } from "react-native";
import Pie from "../../components/Pie";
import { colores, MARCA } from "../../theme";

const INFO = {
  quienes:
    "Somos una empresa de internet de fibra óptica comprometida con conectar a cada hogar y negocio con una conexión rápida, estable y a precio justo.",
  mision:
    "Brindar acceso a internet de alta velocidad con un servicio técnico cercano y confiable, que mejore la vida digital de nuestros clientes.",
  vision:
    "Ser la empresa de internet preferida de la región por su calidad de servicio, innovación y atención al cliente.",
  logros: [
    { valor: "+10 000", etiqueta: "Hogares conectados" },
    { valor: "99,9 %", etiqueta: "Disponibilidad" },
    { valor: "+8", etiqueta: "Años de experiencia" },
  ],
  objetivos: [
    "Ampliar la cobertura de fibra óptica a nuevos distritos.",
    "Mantener un soporte técnico con respuesta rápida.",
    "Ofrecer planes accesibles para cada familia.",
  ],
  valores: ["Compromiso", "Transparencia", "Innovación", "Cercanía"],
};

function Seccion({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.seccion}>
      <Text style={styles.seccionTitulo}>{titulo}</Text>
      {children}
    </View>
  );
}

export default function Explore() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.titulo}>{MARCA}</Text>
        <Text style={styles.parrafo}>{INFO.quienes}</Text>

        <Seccion titulo="Nuestros logros">
          <View style={styles.logros}>
            {INFO.logros.map((l) => (
              <View key={l.etiqueta} style={styles.logro}>
                <Text style={styles.logroValor}>{l.valor}</Text>
                <Text style={styles.logroEtiqueta}>{l.etiqueta}</Text>
              </View>
            ))}
          </View>
        </Seccion>

        <Seccion titulo="Misión">
          <Text style={styles.parrafo}>{INFO.mision}</Text>
        </Seccion>

        <Seccion titulo="Visión">
          <Text style={styles.parrafo}>{INFO.vision}</Text>
        </Seccion>

        <Seccion titulo="Objetivos">
          {INFO.objetivos.map((o) => (
            <Text key={o} style={styles.parrafo}>
              • {o}
            </Text>
          ))}
        </Seccion>

        <Seccion titulo="Nuestros valores">
          <View style={styles.valores}>
            {INFO.valores.map((v) => (
              <View key={v} style={styles.valor}>
                <Text style={styles.valorTexto}>{v}</Text>
              </View>
            ))}
          </View>
        </Seccion>
      </ScrollView>
      <Pie />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colores.fondo },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: colores.primario,
    marginBottom: 8,
  },
  parrafo: {
    fontSize: 15,
    lineHeight: 23,
    color: colores.texto,
    marginBottom: 4,
  },
  seccion: {
    backgroundColor: colores.fondoSuave,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 14,
    padding: 16,
    marginTop: 14,
  },
  seccionTitulo: {
    fontSize: 17,
    fontWeight: "bold",
    color: colores.primario,
    marginBottom: 8,
  },
  logros: { flexDirection: "row", gap: 8 },
  logro: {
    flex: 1,
    backgroundColor: colores.primario,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 6,
    alignItems: "center",
  },
  logroValor: { color: "white", fontSize: 20, fontWeight: "bold" },
  logroEtiqueta: {
    color: colores.textoSobreAzul,
    fontSize: 11,
    marginTop: 2,
    textAlign: "center",
  },
  valores: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  valor: {
    backgroundColor: colores.activo,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  valorTexto: { color: colores.primario, fontWeight: "600" },
});
