import { Ionicons } from "@expo/vector-icons";
import { collection, doc, getDoc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Pie from "../../components/Pie";
import { auth, db } from "../../firebase/firebase";
import { colores, MARCA, MAX_ACCESOS } from "../../theme";

function Cuadro({
  icono,
  valor,
  etiqueta,
  funcional,
}: {
  icono: keyof typeof Ionicons.glyphMap;
  valor: string;
  etiqueta: string;
  funcional?: boolean;
}) {
  return (
    <View style={[styles.cuadro, funcional && styles.cuadroFuncional]}>
      <Ionicons
        name={icono}
        size={26}
        color={funcional ? "white" : colores.primario}
      />
      <Text style={[styles.cuadroValor, funcional && { color: "white" }]}>
        {valor}
      </Text>
      <Text
        style={[
          styles.cuadroEtiqueta,
          funcional && { color: colores.textoSobreAzul },
        ]}
      >
        {etiqueta}
      </Text>
    </View>
  );
}

export default function Inicio() {
  const user = auth.currentUser;
  const [nombre, setNombre] = useState<string>("");
  const [celular, setCelular] = useState<string>("");
  const [totalAccesos, setTotalAccesos] = useState<number>(0);

  useEffect(() => {
    if (!user) return;
    const cargarPerfil = async () => {
      try {
        const snap = await getDoc(doc(db, "usuarios", user.uid));
        if (snap.exists()) {
          setNombre(snap.data().nombres ?? "");
          setCelular(snap.data().celular ?? "");
        }
      } catch (error) {
        console.log("Error al leer perfil", error);
      }
    };
    cargarPerfil();
  }, [user?.uid]);

  useEffect(() => {
    if (!user) return;
    const unsub = onSnapshot(
      collection(db, "usuarios", user.uid, "contactos"),
      (snap) => setTotalAccesos(snap.size),
      (error) => console.log("Error al contar accesos", error),
    );
    return unsub;
  }, [user?.uid]);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.fila}>
          <Cuadro
            icono="speedometer-outline"
            valor="300 Mbps"
            etiqueta="Velocidad de Internet"
          />
          <Cuadro
            icono="calendar-outline"
            valor="Día 15"
            etiqueta="Fecha de pago"
          />
          <Cuadro
            icono="people-outline"
            valor={`${totalAccesos} / ${MAX_ACCESOS}`}
            etiqueta="Accesos registrados"
            funcional
          />
        </View>

        <Text style={styles.saludo}>Hola, {nombre || "Usuario"} 👋</Text>
        <Text style={styles.subtitulo}>Bienvenido a {MARCA}</Text>

        <View style={styles.card}>
          <View style={styles.cardFila}>
            <View style={styles.puntoVerde} />
            <Text style={styles.cardTitulo}>Servicio activo</Text>
          </View>
          <Text style={styles.cardTexto}>
            Tu conexión de fibra óptica está funcionando con normalidad.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Mi cuenta</Text>
          <Text style={styles.cardTexto}>Correo: {user?.email}</Text>
          {!!celular && (
            <Text style={styles.cardTexto}>Celular: {celular}</Text>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Accesos a tu red</Text>
          <Text style={styles.cardTexto}>
            Registra en la sección CRUD los correos y celulares que pueden usar
            tu red. Puedes autorizar hasta {MAX_ACCESOS} accesos.
          </Text>
        </View>
      </ScrollView>
      <Pie />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colores.fondo },
  fila: { flexDirection: "row", gap: 10 },
  cuadro: {
    flex: 1,
    backgroundColor: colores.fondoSuave,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: "center",
  },
  cuadroFuncional: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
  },
  cuadroValor: {
    fontSize: 18,
    fontWeight: "bold",
    color: colores.texto,
    marginTop: 6,
    textAlign: "center",
  },
  cuadroEtiqueta: {
    fontSize: 11,
    color: colores.textoSuave,
    marginTop: 2,
    textAlign: "center",
  },
  saludo: {
    fontSize: 24,
    fontWeight: "bold",
    color: colores.texto,
    marginTop: 22,
  },
  subtitulo: { fontSize: 15, color: colores.textoSuave, marginBottom: 16 },
  card: {
    backgroundColor: colores.fondo,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  cardFila: { flexDirection: "row", alignItems: "center", gap: 8 },
  puntoVerde: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colores.exito,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: colores.primario,
    marginBottom: 4,
  },
  cardTexto: { fontSize: 14, lineHeight: 20, color: colores.texto },
});
