# Memoria del proyecto: registro y autenticación con IA

> Completa los apartados marcados con `[...]` con lo que hayas hecho **tú** de verdad. La práctica valora entender y poder explicar el código.

## 1. Herramientas de IA utilizadas
- Entorno: Visual Studio Code.
- Agente / extensión: `[Cline / Continue / otro]`.
- Otras herramientas: `[por ejemplo, un asistente de chat para generar la primera versión del código]`.
- Dificultades de configuración: `[API key, límites del plan gratuito, modelo que no respondía...]`.

## 2. Modelos y proveedores
| Fase | Proveedor | Modelo | Gratuito / de pago |
|---|---|---|---|
| `[Análisis y diseño]` | `[ ]` | `[ ]` | `[ ]` |
| `[Implementación]` | `[ ]` | `[ ]` | `[ ]` |
| `[Revisión]` | `[ ]` | `[ ]` | `[ ]` |

## 3. Proceso de desarrollo
1. **Análisis de requisitos:** se interpretó el enunciado y se decidió una estructura plana de archivos para poder publicarla en GitHub Pages.
2. **Definición del diseño:** se creó `design.md` a partir de los colores, tipografías, radios y sombras de la galería MurciaGram anterior.
3. **Planificación:** `index.html`, `registro.html`, `login.html`, `auth.css`, `validators.js` (compartido), `registro.js`, `login.js`, `session.js` y `firebase.js`.
4. **Implementación:** formularios con validación en JavaScript (expresión regular de correo, contraseñas coincidentes, mostrar/ocultar contraseña, mensajes comprensibles, bloqueo del envío si hay errores).
5. **Integración con Firebase:** Authentication (correo/contraseña) y Firestore (perfil + historial de accesos), con `firestore.rules`.
6. **Revisión:** `[qué pediste revisar al agente y qué errores o mejoras propuso]`.
7. **Pruebas:** `[casos probados: correo inválido, contraseñas distintas, correo ya registrado, contraseña incorrecta, acceso correcto y registro en Firestore...]`.

## 4. Selección de prompts
| # | Prompt (el real que usaste) | Modificación relevante del agente |
|---|---|---|
| 1 | `[ ]` | `[ ]` |
| 2 | `[ ]` | `[ ]` |
| 3 | `[ ]` | `[ ]` |

## 5. Decisiones técnicas que debes saber explicar
- Por qué la contraseña no va a Firestore (la gestiona Firebase Authentication).
- Por qué la hora de acceso usa `serverTimestamp()` y la regla `== request.time`.
- Por qué el login muestra un único mensaje de "correo o contraseña incorrectos".
- Por qué se borra el usuario de Authentication si falla el guardado del perfil.
- Para qué sirven los dominios autorizados de Firebase.
- Por qué las validaciones del navegador no bastan y se refuerzan en las reglas.

## 5.1 Seguridad y protección de datos
Reglas de Firestore, aviso informativo RGPD/LOPDGDD, edad mínima de 14 años, datos mínimos y claves de acceso (`apiKey` web no secreta + dominios autorizados).

## 6. Capturas de pantalla (añádelas en una carpeta o en el documento de entrega)
1. Registro vacío y registro con errores de validación.
2. Contraseña visible y oculta.
3. Registro correcto y mensaje en el login.
4. Login con error y login correcto.
5. Authentication → Usuarios en la consola de Firebase.
6. Firestore → `users/{uid}` y su subcolección `accesos`.
7. Vista móvil de ambos formularios.
8. La web publicada en GitHub Pages.
