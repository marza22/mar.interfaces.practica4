import {
  auth, db, configOk, signInWithEmailAndPassword, doc, updateDoc, addDoc, collection, serverTimestamp
} from "./firebase.js";
import {
  rules, setFieldError, bindPasswordToggles, hidePasswords, showStatus, hideStatus, setLoading, MSG_SIN_CONFIG
} from "./validators.js";

const form = document.getElementById("login-form");
const status = document.getElementById("form-status");
const submitBtn = document.getElementById("btn-login");
const $ = (id) => document.getElementById(id);

bindPasswordToggles(form);

if (new URLSearchParams(window.location.search).get("registro") === "ok") {
  showStatus(status, "ok", "Cuenta creada correctamente. Ya puedes iniciar sesión.");
}

const validators = {
  email: (el) => rules.email(el.value),
  password: (el) => (el.value ? "" : "Escribe tu contraseña.")
};
function validateField(el) {
  const msg = validators[el.id](el);
  setFieldError(el, msg);
  return msg === "";
}
const touched = new Set();
Object.keys(validators).forEach((id) => {
  const el = $(id);
  el.addEventListener("blur", () => { touched.add(id); validateField(el); });
  el.addEventListener("input", () => { if (touched.has(id)) validateField(el); });
});

function mensajeError(err) {
  switch (err?.code) {
    // Mensaje único a propósito: no revelamos si el correo existe o no
    case "auth/invalid-credential":
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-login-credentials": return "Correo o contraseña incorrectos.";
    case "auth/invalid-email": return "El correo electrónico no es válido.";
    case "auth/user-disabled": return "Esta cuenta está deshabilitada. Contacta con el administrador.";
    case "auth/too-many-requests": return "Demasiados intentos fallidos. Espera unos minutos e inténtalo de nuevo.";
    case "auth/network-request-failed": return "No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.";
    default: return "No se pudo iniciar sesión. Inténtalo de nuevo en unos minutos.";
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideStatus(status);

  const invalid = Object.keys(validators).map($).filter((el) => !validateField(el));
  if (invalid.length) { invalid[0].focus(); return; }
  if (!configOk) { showStatus(status, "error", MSG_SIN_CONFIG); return; }

  hidePasswords(form);
  setLoading(submitBtn, true, "Iniciar sesión", "Comprobando…");

  try {
    const cred = await signInWithEmailAndPassword(auth, $("email").value.trim().toLowerCase(), $("password").value);

    // Registro del acceso: fecha y hora del servidor (no se puede falsear desde el navegador)
    try {
      await updateDoc(doc(db, "users", cred.user.uid), { ultimoAcceso: serverTimestamp() });
      await addDoc(collection(db, "users", cred.user.uid, "accesos"), { fecha: serverTimestamp() });
    } catch (errLog) {
      console.error("No se pudo registrar el acceso en Firestore:", errLog);
    }
    window.location.href = "index.html";
  } catch (err) {
    console.error(err);
    showStatus(status, "error", mensajeError(err));
    setLoading(submitBtn, false, "Iniciar sesión", "");
    $("password").value = "";
    $("password").focus();
  }
});
