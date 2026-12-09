import {
  auth, db, configOk, createUserWithEmailAndPassword, updateProfile, signOut, deleteUser,
  doc, setDoc, serverTimestamp
} from "./firebase.js";
import {
  rules, setFieldError, bindPasswordToggles, hidePasswords, showStatus, hideStatus, setLoading, MSG_SIN_CONFIG
} from "./validators.js";

const form = document.getElementById("registro-form");
const status = document.getElementById("form-status");
const submitBtn = document.getElementById("btn-registro");
const $ = (id) => document.getElementById(id);

// La fecha de nacimiento no puede ser posterior a hoy
$("nacimiento").max = new Date().toISOString().split("T")[0];
bindPasswordToggles(form);

// Un validador por campo (id del input → función que devuelve "" si es válido)
const validators = {
  nombre: (el) => rules.nombre(el.value),
  apellidos: (el) => rules.apellidos(el.value),
  email: (el) => rules.email(el.value),
  password: (el) => rules.password(el.value),
  password2: (el) => {
    if (!el.value) return "Repite la contraseña.";
    return el.value === $("password").value ? "" : "Las contraseñas no coinciden.";
  },
  nacimiento: (el) => rules.nacimiento(el.value),
  direccion: (el) => rules.direccion(el.value),
  cp: (el) => rules.cp(el.value),
  localidad: (el) => rules.localidad(el.value),
  telefono: (el) => rules.telefono(el.value),
  privacidad: (el) => (el.checked ? "" : "Debes aceptar el tratamiento de tus datos para registrarte.")
};

function validateField(el) {
  const msg = validators[el.id](el);
  setFieldError(el, msg);
  return msg === "";
}

// Validación en vivo: al salir del campo y, después, mientras se escribe
const touched = new Set();
Object.keys(validators).forEach((id) => {
  const el = $(id);
  el.addEventListener("blur", () => { touched.add(id); validateField(el); });
  el.addEventListener(el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input", () => {
    if (touched.has(id) || el.type === "checkbox") validateField(el);
    if (id === "password" && touched.has("password2")) validateField($("password2"));
  });
});

function mensajeError(err) {
  switch (err?.code) {
    case "auth/email-already-in-use": return "Ya existe una cuenta con ese correo. Prueba a iniciar sesión.";
    case "auth/invalid-email": return "El correo electrónico no es válido.";
    case "auth/weak-password": return "La contraseña es demasiado débil. Usa al menos 8 caracteres con letras y números.";
    case "auth/network-request-failed": return "No hay conexión con el servidor. Revisa tu internet e inténtalo de nuevo.";
    case "auth/operation-not-allowed": return "El registro con correo y contraseña no está activado en Firebase (Authentication → Sign-in method).";
    case "auth/too-many-requests": return "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.";
    case "permission-denied": return "No se pudieron guardar tus datos (reglas de seguridad de Firestore). Inténtalo de nuevo.";
    default: return "No se pudo completar el registro. Inténtalo de nuevo en unos minutos.";
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideStatus(status);

  const invalid = Object.keys(validators).map($).filter((el) => !validateField(el));
  if (invalid.length) {
    invalid[0].focus();
    showStatus(status, "error", `Revisa el formulario: hay ${invalid.length} campo${invalid.length > 1 ? "s" : ""} con errores.`);
    return;
  }
  if (!configOk) { showStatus(status, "error", MSG_SIN_CONFIG); return; }

  hidePasswords(form);
  setLoading(submitBtn, true, "Crear cuenta", "Creando cuenta…");

  const email = $("email").value.trim().toLowerCase();
  const nombre = $("nombre").value.trim();
  const apellidos = $("apellidos").value.trim();

  try {
    // 1) Credenciales: las gestiona Firebase Authentication (la contraseña NUNCA se guarda en Firestore)
    const cred = await createUserWithEmailAndPassword(auth, email, $("password").value);
    try {
      await updateProfile(cred.user, { displayName: `${nombre} ${apellidos}` });
      // 2) Datos adicionales del perfil en Firestore
      await setDoc(doc(db, "users", cred.user.uid), {
        nombre,
        apellidos,
        email,
        fechaNacimiento: $("nacimiento").value,
        direccion: $("direccion").value.trim(),
        codigoPostal: $("cp").value.trim(),
        localidad: $("localidad").value.trim(),
        telefono: $("telefono").value.trim(),
        municipioFavorito: $("municipio").value,
        aceptaPrivacidad: true,
        createdAt: serverTimestamp(),
        ultimoAcceso: null
      });
    } catch (errPerfil) {
      // Evita cuentas "huérfanas" sin perfil si falla el guardado
      await deleteUser(cred.user).catch(() => {});
      throw errPerfil;
    }
    await signOut(auth);
    window.location.href = "login.html?registro=ok";
  } catch (err) {
    console.error(err);
    showStatus(status, "error", mensajeError(err));
    setLoading(submitBtn, false, "Crear cuenta", "");
  }
});
