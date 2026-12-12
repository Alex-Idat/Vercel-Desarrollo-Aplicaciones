import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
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
import { auth } from "../../firebase/firebase";
import { colores, MARCA } from "../../theme";

const mensajeError = (code?: string) => {
  switch (code) {
    case "auth/invalid-email":
      return "El correo no tiene un formato válido";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Correo o contraseña incorrectos";
    case "auth/too-many-requests":
      return "Demasiados intentos. Intenta más tarde";
    case "auth/network-request-failed":
      return "Sin conexión. Revisa tu internet";
    default:
      return "No se pudo iniciar sesión";
  }
};

export default function Login() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSignin = async () => {
    if (!email.trim() || !password) {
      alert("Completa tu correo y contraseña");
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error: any) {
      alert(mensajeError(error?.code));
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async () => {
    if (!email.trim()) {
      alert("Escribe tu correo arriba y vuelve a presionar este botón");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email.trim());
      alert("Te enviamos un correo para restablecer tu contraseña");
    } catch (error: any) {
      alert(mensajeError(error?.code));
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Parte superior azul */}
        <View style={[styles.hero, { paddingTop: insets.top + 40 }]}>
          <Ionicons name="wifi" size={52} color="white" />
          <Text style={styles.marca}>{MARCA}</Text>
          <Text style={styles.lema}>Internet de alta velocidad</Text>
        </View>

        {/* Formulario */}
        <View style={styles.form}>
          <Text style={styles.titulo}>Iniciar sesión</Text>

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
            placeholder="Tu contraseña"
            placeholderTextColor={colores.textoSuave}
            style={styles.input}
            secureTextEntry
            autoCapitalize="none"
            onChangeText={setPassword}
            value={password}
          />

          <TouchableOpacity onPress={handleForgot} style={styles.olvidar}>
            <Text style={styles.olvidarTexto}>¿Olvidaste tu contraseña?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.boton, loading && { opacity: 0.6 }]}
            onPress={handleSignin}
            disabled={loading}
          >
            <Text style={styles.botonTexto}>
              {loading ? "Cargando..." : "Ingresar"}
            </Text>
          </TouchableOpacity>

          <View style={styles.registro}>
            <Text style={{ color: colores.textoSuave }}>
              ¿Aún no tienes cuenta?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/signup")}>
              <Text style={styles.registroLink}>Crear cuenta</Text>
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
    paddingBottom: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  marca: { color: "white", fontSize: 32, fontWeight: "bold", marginTop: 8 },
  lema: { color: colores.textoSobreAzul, fontSize: 15, marginTop: 4 },
  form: { padding: 25, flex: 1 },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: colores.texto,
    marginBottom: 15,
  },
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
  olvidar: { alignSelf: "flex-end", marginTop: 12 },
  olvidarTexto: { color: colores.acento, fontWeight: "600" },
  boton: {
    marginTop: 22,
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
