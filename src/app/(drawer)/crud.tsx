import { Ionicons } from "@expo/vector-icons";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Pie from "../../components/Pie";
import { auth, db } from "../../firebase/firebase";
import { colores, MAX_ACCESOS } from "../../theme";

type Acceso = {
  dni: string;
  correo: string;
  celular: string;
};

export default function Crud() {
  const [dni, setDni] = useState<string>("");
  const [correo, setCorreo] = useState<string>("");
  const [celular, setCelular] = useState<string>("");
  const [accesos, setAccesos] = useState<Acceso[]>([]);
  const [editando, setEditando] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const uid = auth.currentUser?.uid;
  const lleno = accesos.length >= MAX_ACCESOS;

  useEffect(() => {
    if (!uid) return;
    const unsub = onSnapshot(
      collection(db, "usuarios", uid, "contactos"),
      (snapshot) => {
        const lista = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            dni: d.id,
            correo: data.correo ?? "",
            celular: data.celular ?? "",
          } as Acceso;
        });
        lista.sort((a, b) => a.dni.localeCompare(b.dni));
        setAccesos(lista);
      },
      (error) => {
        console.log("Error al leer accesos", error);
        alert("No se pudieron cargar los accesos");
      },
    );
    return unsub;
  }, [uid]);

  const limpiarFormulario = () => {
    setDni("");
    setCorreo("");
    setCelular("");
    setEditando(false);
  };

  const validar = () => {
    if (dni.trim().length !== 8) {
      alert("El DNI debe tener 8 dígitos");
      return false;
    }
    if (!correo.trim() || !celular.trim()) {
      alert("Completa el correo y el celular");
      return false;
    }
    if (!correo.includes("@")) {
      alert("El correo no es válido");
      return false;
    }
    if (celular.trim().length !== 9) {
      alert("El celular debe tener 9 dígitos");
      return false;
    }
    return true;
  };

  const crear = async () => {
    if (!uid) return;
    if (lleno) {
      alert(`Ya registraste el máximo de ${MAX_ACCESOS} accesos`);
      return;
    }
    if (!validar()) return;
    setLoading(true);
    try {
      const ref = doc(db, "usuarios", uid, "contactos", dni.trim());
      const existe = await getDoc(ref);
      if (existe.exists()) {
        alert("Ya existe un acceso con ese DNI");
        return;
      }
      await setDoc(ref, {
        correo: correo.trim(),
        celular: celular.trim(),
        creado: new Date().toISOString(),
      });
      limpiarFormulario();
    } catch (error) {
      console.log("Error al crear", error);
      alert("No se pudo registrar el acceso");
    } finally {
      setLoading(false);
    }
  };

  const actualizar = async () => {
    if (!uid || !validar()) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, "usuarios", uid, "contactos", dni.trim()), {
        correo: correo.trim(),
        celular: celular.trim(),
      });
      limpiarFormulario();
    } catch (error) {
      console.log("Error al actualizar", error);
      alert("No se pudo actualizar el acceso");
    } finally {
      setLoading(false);
    }
  };

  const eliminar = (a: Acceso) => {
    Alert.alert("Eliminar acceso", `¿Quitar el acceso del DNI ${a.dni}?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteDoc(doc(db, "usuarios", uid!, "contactos", a.dni));
            if (editando && dni === a.dni) limpiarFormulario();
          } catch (error) {
            console.log("Error al eliminar", error);
            alert("No se pudo eliminar el acceso");
          }
        },
      },
    ]);
  };

  const seleccionar = (a: Acceso) => {
    setDni(a.dni);
    setCorreo(a.correo);
    setCelular(a.celular);
    setEditando(true);
  };

  const formulario = (
    <View>
      <Text style={styles.titulo}>Accesos a la red</Text>
      <Text style={styles.subtitulo}>
        Autoriza los correos y celulares que pueden usar tu conexión.
      </Text>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>
          {editando ? "Editar acceso" : "Nuevo acceso"}
        </Text>

        <TextInput
          placeholder="DNI"
          placeholderTextColor={colores.textoSuave}
          maxLength={8}
          keyboardType="numeric"
          style={[styles.input, editando && styles.inputBloqueado]}
          editable={!editando}
          onChangeText={setDni}
          value={dni}
        />
        <TextInput
          placeholder="Correo electrónico"
          placeholderTextColor={colores.textoSuave}
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
          onChangeText={setCorreo}
          value={correo}
        />
        <TextInput
          placeholder="Celular"
          placeholderTextColor={colores.textoSuave}
          maxLength={9}
          keyboardType="number-pad"
          style={styles.input}
          onChangeText={setCelular}
          value={celular}
        />

        {lleno && !editando && (
          <Text style={styles.aviso}>
            Alcanzaste el máximo de {MAX_ACCESOS} accesos. Elimina uno para
            registrar otro.
          </Text>
        )}

        <View style={styles.filaBotones}>
          <TouchableOpacity
            style={[
              styles.boton,
              (loading || (lleno && !editando)) && { opacity: 0.5 },
            ]}
            onPress={editando ? actualizar : crear}
            disabled={loading || (lleno && !editando)}
          >
            <Text style={styles.botonTexto}>
              {editando ? "Actualizar" : "Guardar"}
            </Text>
          </TouchableOpacity>

          {editando && (
            <TouchableOpacity
              style={[styles.boton, styles.botonGris]}
              onPress={limpiarFormulario}
            >
              <Text style={styles.botonTexto}>Cancelar</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <Text style={styles.listaTitulo}>
        Accesos autorizados ({accesos.length}/{MAX_ACCESOS})
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={{ padding: 16 }}
        data={accesos}
        keyExtractor={(item) => item.dni}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={formulario}
        ListEmptyComponent={
          <Text style={styles.vacio}>Aún no hay accesos registrados</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => seleccionar(item)}
          >
            <View style={styles.cardIcono}>
              <Ionicons name="person-outline" size={22} color="white" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardDni}>DNI {item.dni}</Text>
              <Text style={styles.cardDato}>{item.correo}</Text>
              <Text style={styles.cardDato}>{item.celular}</Text>
            </View>
            <TouchableOpacity
              style={styles.botonEliminar}
              onPress={() => eliminar(item)}
            >
              <Ionicons name="trash-outline" size={20} color="white" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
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
    marginTop: 2,
    marginBottom: 14,
  },
  formCard: {
    backgroundColor: colores.fondoSuave,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 14,
    padding: 16,
  },
  formTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: colores.texto,
    marginBottom: 4,
  },
  input: {
    backgroundColor: colores.fondo,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 13,
    marginTop: 10,
    color: colores.texto,
  },
  inputBloqueado: { backgroundColor: colores.activo },
  aviso: { color: colores.peligro, fontSize: 13, marginTop: 12 },
  filaBotones: { flexDirection: "row", gap: 10, marginTop: 16 },
  boton: {
    flex: 1,
    backgroundColor: colores.primario,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  botonGris: { backgroundColor: colores.textoSuave },
  botonTexto: { color: "white", fontWeight: "bold" },
  listaTitulo: {
    fontSize: 17,
    fontWeight: "bold",
    color: colores.primario,
    marginTop: 22,
    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colores.fondo,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  cardIcono: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colores.primario,
    alignItems: "center",
    justifyContent: "center",
  },
  cardDni: {
    fontSize: 16,
    fontWeight: "bold",
    color: colores.texto,
    marginBottom: 2,
  },
  cardDato: { fontSize: 13, color: colores.textoSuave },
  botonEliminar: {
    backgroundColor: colores.peligro,
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  vacio: { color: colores.textoSuave, textAlign: "center", marginTop: 10 },
});
