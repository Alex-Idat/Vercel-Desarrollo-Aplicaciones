import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAYrpMWpR9DnexsorbeS9lmVd8JmFQyHXU",
  authDomain: "final-fc879.firebaseapp.com",
  projectId: "final-fc879",
  storageBucket: "final-fc879.firebasestorage.app",
  messagingSenderId: "108073305666",
  appId: "1:108073305666:web:afa93baa417b2cb84e4fdb",
};

// Evita inicializar dos veces cuando la app se recarga (Fast Refresh)
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

function crearAuth() {
  try {
    // Guarda la sesión en el celular con AsyncStorage
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    // Si ya estaba inicializado (recarga en caliente), reutiliza esa instancia
    return getAuth(app);
  }
}

export const auth = crearAuth();
export const db = getFirestore(app);
