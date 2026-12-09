// ============================================================
//  Configuración e inicialización de Firebase (SDK modular v10)
//  1) Firebase Console → Configuración del proyecto → Tus apps → Web (</>)
//  2) Copia los valores de "firebaseConfig" y pégalos aquí abajo.
//  Nota: la apiKey web de Firebase NO es un secreto; la seguridad real
//  la dan las reglas de Firestore (firestore.rules) y los dominios autorizados.
// ============================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "PEGA_AQUI_TU_API_KEY",
  authDomain: "PEGA_AQUI_TU_PROYECTO.firebaseapp.com",
  projectId: "PEGA_AQUI_TU_PROJECT_ID",
  storageBucket: "PEGA_AQUI_TU_PROYECTO.firebasestorage.app",
  messagingSenderId: "PEGA_AQUI_TU_SENDER_ID",
  appId: "PEGA_AQUI_TU_APP_ID"
};

// true cuando ya has sustituido todos los "PEGA_AQUI_..."
export const configOk = !Object.values(firebaseConfig).some((v) => String(v).startsWith("PEGA_AQUI"));

export const app = configOk ? initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;

// Funciones de Firebase reexportadas para usar siempre la misma versión del SDK
export {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile,
  signOut, deleteUser, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
export {
  doc, setDoc, updateDoc, addDoc, collection, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
