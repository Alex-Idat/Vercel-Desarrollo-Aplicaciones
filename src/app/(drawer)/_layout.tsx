import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Splash from "../../components/Splash";
import { auth, db } from "../../firebase/firebase";
import { colores } from "../../theme";

const icono =
  (name: any) =>
  ({ color, size }: any) => <Ionicons name={name} size={size} color={color} />;

function CustomDrawerContent(props: any) {
  const insets = useSafeAreaInsets();
  const user = auth.currentUser;
  const [nombre, setNombre] = useState<string>("");

  useEffect(() => {
    if (!user) return;
    const cargarNombre = async () => {
      try {
        const snap = await getDoc(doc(db, "usuarios", user.uid));
        if (snap.exists()) setNombre(snap.data().nombres ?? "");
      } catch (error) {
        console.log("Error al leer el nombre", error);
      }
    };
    cargarNombre();
  }, [user?.uid]);

  const inicial = (nombre || user?.email || "?").charAt(0).toUpperCase();

  return (
    <View style={{ flex: 1, backgroundColor: colores.fondo }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 10 }}>
        {/* Cabecera azul con el usuario */}
        <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarTexto}>{inicial}</Text>
          </View>
          <Text style={styles.nombre} numberOfLines={1}>
            {nombre || "Usuario"}
          </Text>
          <Text style={styles.email} numberOfLines={1}>
            {user?.email}
          </Text>
        </View>

        {/* Pantallas */}
        <View style={{ paddingTop: 12, paddingHorizontal: 10 }}>
          {props.state.routes.map((route: any, index: number) => {
            const { options } = props.descriptors[route.key];
            const activo = props.state.index === index;
            const color = activo ? colores.primario : colores.texto;
            const label =
              typeof options.drawerLabel === "string"
                ? options.drawerLabel
                : (options.title ?? route.name);

            return (
              <TouchableOpacity
                key={route.key}
                style={[styles.item, activo && styles.itemActivo]}
                onPress={() => {
                  if (activo) {
                    props.navigation.closeDrawer();
                    return;
                  }
                  props.onNavegar?.(); // lanza el splash de 5 segundos
                  props.navigation.navigate(route.name);
                }}
              >
                {options.drawerIcon?.({ color, size: 22, focused: activo })}
                <Text style={[styles.itemTexto, { color }]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Pie azul con el botón de cerrar sesión */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 15 }]}>
        <TouchableOpacity
          style={styles.botonSalir}
          onPress={() => signOut(auth)}
        >
          <Ionicons name="log-out-outline" size={22} color="white" />
          <Text style={styles.botonSalirTexto}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function DrawerLayout() {
  // Empieza en true: el splash aparece al iniciar sesión (cuando se monta el Drawer)
  const [splash, setSplash] = useState<boolean>(true);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => (
          <CustomDrawerContent {...props} onNavegar={() => setSplash(true)} />
        )}
        screenOptions={{
          headerStyle: { backgroundColor: colores.primario },
          headerTintColor: "white",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Drawer.Screen
          name="inicio"
          options={{
            drawerLabel: "Inicio",
            title: "Inicio",
            drawerIcon: icono("home-outline"),
          }}
        />
        <Drawer.Screen
          name="explore"
          options={{
            drawerLabel: "Nosotros",
            title: "Nosotros",
            drawerIcon: icono("information-circle-outline"),
          }}
        />
        <Drawer.Screen
          name="contactos"
          options={{
            drawerLabel: "Contactos",
            title: "Contactos",
            drawerIcon: icono("call-outline"),
          }}
        />
        <Drawer.Screen
          name="crud"
          options={{
            drawerLabel: "CRUD",
            title: "CRUD",
            drawerIcon: icono("people-outline"),
          }}
        />
      </Drawer>

      {/* Splash de 5 segundos: cubre toda la pantalla, incluida la barra superior */}
      {splash && <Splash onFinish={() => setSplash(false)} />}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colores.primario,
    paddingHorizontal: 20,
    paddingBottom: 22,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarTexto: { fontSize: 28, fontWeight: "bold", color: colores.primario },
  nombre: { color: "white", fontSize: 18, fontWeight: "bold" },
  email: { color: colores.textoSobreAzul, fontSize: 14, marginTop: 2 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 4,
  },
  itemActivo: { backgroundColor: colores.activo },
  itemTexto: { fontSize: 16, fontWeight: "600" },
  footer: {
    backgroundColor: colores.primario,
    paddingTop: 15,
    paddingHorizontal: 15,
  },
  botonSalir: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "white",
    backgroundColor: "rgba(255,255,255,0.12)",
    paddingVertical: 12,
    borderRadius: 10,
  },
  botonSalirTexto: { color: "white", fontWeight: "bold", fontSize: 16 },
});
