// Validaciones y utilidades de interfaz compartidas por registro y login.
// Recuerda: son un complemento. La seguridad real está en Firebase Auth + reglas de Firestore.

export const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
export const NAME_RE = /^\p{L}[\p{L}\s'’.-]{1,59}$/u;
export const CP_RE = /^(0[1-9]|[1-4]\d|5[0-2])\d{3}$/;            // códigos postales de España 01000–52999
export const TEL_RE = /^(\+34[\s-]?)?[6-9]\d{2}[\s-]?\d{3}[\s-]?\d{3}$/;
export const MIN_AGE = 14;                                         // edad mínima de consentimiento (LOPDGDD, art. 7)

export const rules = {
  nombre: (v) => (NAME_RE.test(v.trim()) ? "" : "Escribe tu nombre (mínimo 2 letras, sin números)."),
  apellidos: (v) => (NAME_RE.test(v.trim()) ? "" : "Escribe tus apellidos (mínimo 2 letras, sin números)."),
  email: (v) => {
    if (!v.trim()) return "Escribe tu correo electrónico.";
    return EMAIL_RE.test(v.trim()) ? "" : "El correo no tiene un formato válido. Ejemplo: nombre@correo.es";
  },
  password: (v) => {
    if (!v) return "Escribe una contraseña.";
    if (v.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
    if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return "Incluye al menos una letra y un número.";
    return "";
  },
  nacimiento: (v) => {
    if (!v) return "Indica tu fecha de nacimiento.";
    const d = new Date(v + "T00:00:00");
    if (Number.isNaN(d.getTime()) || d.getFullYear() < 1900) return "La fecha de nacimiento no es válida.";
    const hoy = new Date();
    if (d > hoy) return "La fecha de nacimiento no puede ser futura.";
    const limite = new Date(); limite.setFullYear(hoy.getFullYear() - MIN_AGE);
    return d > limite ? `Debes tener al menos ${MIN_AGE} años para registrarte.` : "";
  },
  direccion: (v) => (v.trim().length >= 5 ? "" : "Escribe tu dirección (calle y número)."),
  cp: (v) => (CP_RE.test(v.trim()) ? "" : "El código postal debe tener 5 dígitos válidos (ej. 30001)."),
  localidad: (v) => (v.trim().length >= 2 ? "" : "Escribe tu localidad."),
  telefono: (v) => (!v.trim() || TEL_RE.test(v.trim()) ? "" : "Teléfono no válido. Ejemplo: 612 345 678")
};

/** Muestra u oculta el error de un campo (usa el <p id="{id}-error"> asociado). */
export function setFieldError(input, message) {
  const out = document.getElementById(`${input.id}-error`);
  if (out) out.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
  input.closest(".field")?.classList.toggle("has-error", Boolean(message));
}

/** Botones de mostrar/ocultar contraseña. */
export function bindPasswordToggles(root = document) {
  root.querySelectorAll(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.classList.toggle("is-visible", show);
      btn.setAttribute("aria-pressed", String(show));
      btn.setAttribute("aria-label", show ? "Ocultar contraseña" : "Mostrar contraseña");
    });
  });
}

/** Vuelve a ocultar todas las contraseñas (se usa al enviar el formulario). */
export function hidePasswords(root = document) {
  root.querySelectorAll(".toggle-pass.is-visible").forEach((btn) => btn.click());
}

/** Banner de estado accesible (role="alert"). Usa textContent: nunca innerHTML con datos del usuario. */
export function showStatus(el, type, message) {
  el.className = `status status--${type}`;
  el.textContent = message;
  el.hidden = false;
  el.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
export function hideStatus(el) { el.hidden = true; el.textContent = ""; }

export function setLoading(button, loading, textIdle, textBusy) {
  button.disabled = loading;
  button.classList.toggle("is-loading", loading);
  button.textContent = loading ? textBusy : textIdle;
}

export const MSG_SIN_CONFIG =
  "Firebase todavía no está configurado. Pega tu firebaseConfig en firebase.js (mira el README).";
