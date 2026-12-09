// Se carga en index.html: cambia el icono de acceso por saludo + "Salir" cuando hay sesión.
import { auth, configOk, onAuthStateChanged, signOut } from "./firebase.js";

if (configOk) {
  const link = document.getElementById("user-link");
  const greeting = document.getElementById("user-greeting");
  const logout = document.getElementById("logout-btn");

  onAuthStateChanged(auth, (user) => {
    const logged = Boolean(user);
    link.hidden = logged;
    logout.hidden = !logged;
    greeting.hidden = !logged;
    if (logged) greeting.textContent = `Hola, ${(user.displayName || user.email).split(" ")[0]}`;
  });
  logout.addEventListener("click", () => signOut(auth));
}
