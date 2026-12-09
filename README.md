# MurciaGram · Registro y autenticación con Firebase

Aplicación web (HTML + CSS + JavaScript) con registro e inicio de sesión sobre **Firebase Authentication** y **Cloud Firestore**, coherente con la galería MurciaGram de la práctica anterior.

## Archivos (todos en la raíz del repositorio)
| Archivo | Para qué sirve |
|---|---|
| `index.html` | Galería MurciaGram + icono de acceso arriba a la derecha |
| `registro.html` / `login.html` | Páginas de registro y de autenticación (enlazadas entre sí) |
| `auth.css` | Estilos de los formularios (según `design.md`) |
| `design.md` | Sistema de diseño usado como contexto para el agente de IA |
| `firebase.js` | **Aquí pegas tu `firebaseConfig`** |
| `validators.js`, `registro.js`, `login.js`, `session.js` | Validaciones, lógica y sesión |
| `firestore.rules` | Reglas de seguridad de Firestore |
| `MEMORIA.md` | Memoria del proceso, modelos, prompts y capturas |

## Puesta en marcha de Firebase (una sola vez)
1. [console.firebase.google.com](https://console.firebase.google.com) → **Agregar proyecto**.
2. **Compilación → Authentication → Comenzar → Método de acceso → Correo electrónico/contraseña → Habilitar**.
3. **Compilación → Firestore Database → Crear base de datos** (modo producción; elige región `eur3` o `europe-southwest1`).
4. Pestaña **Reglas** de Firestore: pega el contenido de `firestore.rules` y pulsa **Publicar**.
5. **Configuración del proyecto (⚙) → Tus apps → Web (`</>`)** → registra la app y copia `firebaseConfig` dentro de `firebase.js`.
6. **Authentication → Configuración → Dominios autorizados → Agregar dominio**: `TU-USUARIO.github.io` (sin esto el login falla en GitHub Pages; `localhost` ya viene autorizado).

> La `apiKey` de una app web de Firebase no es secreta. La protección real son las reglas de Firestore y los dominios autorizados.

## Publicar en GitHub Pages
1. Crea un repositorio público y sube **todos** los archivos en la raíz (**Add file → Upload files**, arrastra todo junto).
2. **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
3. Abre `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

Para probar en local usa la extensión **Live Server** de VS Code: los módulos JS no funcionan abriendo el HTML con doble clic (`file://`).

## Qué guarda Firebase
- **Authentication:** correo y contraseña (la contraseña solo existe aquí, cifrada por Firebase).
- **Firestore `users/{uid}`:** nombre, apellidos, correo, fecha de nacimiento, dirección, teléfono (opcional), municipio favorito, aceptación de privacidad, fecha de alta y `ultimoAcceso`.
- **Firestore `users/{uid}/accesos/{id}`:** un documento con la fecha y hora de cada inicio de sesión correcto (hora del servidor).
- **Nunca** se guardan contraseñas en Firestore ni en `localStorage`.

## Seguridad aplicada
- Reglas: cada usuario solo lee/escribe lo suyo; el historial de accesos solo admite altas con hora del servidor; no se puede borrar nada; el resto, denegado.
- Mensaje único para credenciales incorrectas (no revela si el correo existe).
- Mensajes de error mostrados con `textContent` (sin `innerHTML`).
- Edad mínima de 14 años y aviso de protección de datos (RGPD / LOPDGDD) con casilla obligatoria.
- Las validaciones del navegador son complementarias: la autenticación real la hace Firebase.
