import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Pie from "../../components/Pie";
import { auth, db } from "../../firebase/firebase";
import { colores, MARCA } from "../../theme";

const mensajeError = (code?: string) => {
  switch (code) {
    case "auth/email-already-in-use":
      return "Ese correo ya está registrado";
    case "auth/invalid-email":
      return "El correo no tiene un formato válido";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres";
    case "auth/network-request-failed":
      return "Sin conexión. Revisa tu internet";
    default:
      return "No se pudo crear la cuenta";
  }
};

export default function Signup() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [nombres, setNombres] = useState<string>("");
  const [celular, setCelular] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSignup = async () => {
    if (!nombres.trim() || !celular.trim() || !email.trim() || !password) {
      alert("Completa todos los campos");
      return;
    }
    if (password.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      try {
        await setDoc(doc(db, "usuarios", user.uid), {
          nombres: nombres.trim(),
          celular: celular.trim(),
          email: email.trim(),
          creado: new Date().toISOString(),
        });
      } catch (e) {
        console.log("Error al guardar perfil", e);
        alert("Tu cuenta se creó, pero no pudimos guardar tu perfil");
      }
    } catch (error: any) {
      console.log("ERROR SIGNUP:", error?.code, error?.message);
      alert(mensajeError(error?.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.hero, { paddingTop: insets.top + 30 }]}>
          <Ionicons name="wifi" size={44} color="white" />
          <Text style={styles.marca}>{MARCA}</Text>
          <Text style={styles.lema}>Crea tu cuenta</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Nombres</Text>
          <TextInput
            placeholder="Tus nombres"
            placeholderTextColor={colores.textoSuave}
            style={styles.input}
            onChangeText={setNombres}
            value={nombres}
          />

          <Text style={styles.label}>Celular</Text>
          <TextInput
            placeholder="999 999 999"
            placeholderTextColor={colores.textoSuave}
            style={styles.input}
            keyboardType="phone-pad"
            maxLength={9}
            onChangeText={setCelular}
            value={celular}
          />

          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput
            placeholder="tucorreo@ejemplo.com"
            placeholderTextColor={colores.textoSuave}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setEmail}
            value={email}
          />

          <Text style={styles.label}>Contraseña</Text>
          <TextInput
            placeholder="Mínimo 6 caracteres"
            placeholderTextColor={colores.textoSuave}
            style={styles.input}
            secureTextEntry
            autoCapitalize="none"
            onChangeText={setPassword}
            value={password}
          />

          <TouchableOpacity
            style={[styles.boton, loading && { opacity: 0.6 }]}
            onPress={handleSignup}
            disabled={loading}
          >
            <Text style={styles.botonTexto}>
              {loading ? "Creando cuenta..." : "Crear cuenta"}
            </Text>
          </TouchableOpacity>

          <View style={styles.registro}>
            <Text style={{ color: colores.textoSuave }}>
              ¿Ya tienes cuenta?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.replace("/login")}>
              <Text style={styles.registroLink}>Iniciar sesión</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <Pie />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colores.fondo },
  hero: {
    backgroundColor: colores.primario,
    alignItems: "center",
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  marca: { color: "white", fontSize: 28, fontWeight: "bold", marginTop: 6 },
  lema: { color: colores.textoSobreAzul, fontSize: 15, marginTop: 4 },
  form: { padding: 25, flex: 1 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colores.primario,
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    minHeight: 50,
    backgroundColor: colores.fondoSuave,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 10,
    paddingHorizontal: 15,
    color: colores.texto,
  },
  boton: {
    marginTop: 24,
    height: 50,
    backgroundColor: colores.primario,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  botonTexto: { color: "white", fontWeight: "bold", fontSize: 17 },
  registro: { flexDirection: "row", justifyContent: "center", marginTop: 22 },
  registroLink: { color: colores.primario, fontWeight: "bold" },
});
