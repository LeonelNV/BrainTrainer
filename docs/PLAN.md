# Plan del proyecto: Brain Trainer (nombre provisional)

> Documento para un agente de código en VS Code. Léelo completo antes de empezar.
> Trabaja **fase por fase**. Al terminar cada fase, detente, resume lo que hiciste y espera mi aprobación antes de seguir.

## 1. Contexto y objetivo

Web app (PWA) para entrenar el cerebro y retomar la práctica de programación:

- Retos de **aritmética mental** cronometrados (estilo Numbio).
- Ejercicios de **Python, SQL y TypeScript** que se ejecutan **en el navegador**, sin backend.
- Retos de **lectura de código** ("¿qué imprime?", "encuentra el bug", "¿qué complejidad tiene?").
- Juegos de **memoria y lógica** (n-back, secuencias).
- **Sesión diaria** de unos 10 minutos con racha.
- Más adelante, **dificultad adaptativa** (Elo) y **repetición espaciada**, más un análisis de ML sobre mis propios datos de práctica.

También va a formar parte de mi portafolio, así que el código, el README y los commits tienen que estar limpios.

## 2. Stack (no lo cambies sin preguntarme)

| Área | Tecnología |
|---|---|
| Build / framework | Vite + React + TypeScript (modo `strict`) |
| Ruteo | React Router |
| Estado | Zustand |
| Estilos | Tailwind CSS |
| Editor de código | CodeMirror 6 (`@uiw/react-codemirror` o la integración directa) |
| Python | Pyodide, con carga diferida (lazy) |
| SQL | sql.js (SQLite en WebAssembly) |
| TypeScript | `esbuild-wasm` (o el compilador `typescript`) para transpilar y luego ejecutar el JS |
| Persistencia | IndexedDB con Dexie |
| PWA | `vite-plugin-pwa` (Workbox) |
| Tests | Vitest + Testing Library; Playwright para algunos e2e |
| Calidad | ESLint + Prettier |
| Deploy | AWS: S3 + CloudFront, con GitHub Actions |

Reglas generales:

- Todo el código de usuario se ejecuta en un **Web Worker** con **timeout**. Si se pasa del tiempo, se usa `worker.terminate()` y se recrea el worker. Un bucle infinito nunca debe congelar la UI.
- Las dependencias pesadas (Pyodide, sql.js, esbuild-wasm) se cargan **solo al entrar a su sección**.
- Mobile-first: la app se tiene que usar bien en el celular.
- Commits pequeños con mensajes descriptivos (Conventional Commits).

## 3. Modelo de datos

### Retos (contenido)

Los retos de código viven como **archivos JSON/YAML en el repo** (`/content/{python,sql,typescript,lectura}/*.json`), y un script los valida contra un esquema (Zod). Ejemplo:

```json
{
  "id": "sql-001",
  "lenguaje": "sql",
  "tipo": "escribir",
  "titulo": "Clientes con más de 3 pedidos",
  "enunciado": "Devuelve nombre y total de pedidos de los clientes con más de 3 pedidos, ordenados de mayor a menor.",
  "dificultad": 2,
  "tags": ["group by", "having"],
  "setup": "CREATE TABLE ...; INSERT INTO ...;",
  "codigo_inicial": "SELECT ",
  "solucion": "SELECT ...",
  "validacion": { "modo": "resultado_igual", "ordenado": true },
  "pistas": ["Usa GROUP BY", "HAVING filtra después de agrupar"]
}
```

- **Python / TS:** la validación se hace con casos de prueba (entrada → salida esperada) o con aserciones.
- **SQL:** se compara el resultado de la consulta del usuario contra el de `solucion`, sobre la misma base semilla.
- **Lectura de código:** opción múltiple o respuesta exacta.

### Intentos (lo que guardo en IndexedDB)

```ts
interface Intento {
  id: string;
  ejercicioId: string;      // o "arit-<operacion>-<nivel>" para aritmética
  categoria: 'aritmetica' | 'python' | 'sql' | 'typescript' | 'lectura' | 'memoria';
  correcto: boolean;
  tiempoMs: number;
  dificultad: number;
  pistasUsadas: number;
  fecha: string;            // ISO
  ratingUsuarioAntes?: number;
  ratingEjercicioAntes?: number;
}
```

Este registro es el dataset de la fase de ML, así que **guarda todos los intentos desde el día 1** y agrega exportación a CSV/JSON.

## 4. Fases

### Fase 0 — Setup del repo
- Proyecto Vite + React + TS, Tailwind, ESLint, Prettier, Vitest.
- Estructura de carpetas: `src/features/<modulo>`, `src/workers`, `src/lib`, `content/`.
- README inicial con la descripción, el stack y cómo correrlo.
- **Entregable:** `npm run dev` funciona y hay un layout vacío con navegación.

### Fase 1 — Exploración de diseño (IMPORTANTE)
Antes de construir la UI definitiva, **muéstrame varias opciones de diseño que pueda ver en el navegador** para elegir una.

- Crea **3 o 4 propuestas visuales distintas** en una ruta `/design-lab`, con un selector para cambiar entre ellas. Otra opción es hacerlas como páginas HTML separadas en `/design-options/`.
- Cada propuesta tiene que mostrar las mismas pantallas clave:
  1. Inicio / dashboard (racha, sesión del día, accesos a módulos).
  2. Reto de aritmética en curso (número grande, teclado numérico en pantalla, temporizador).
  3. Reto de código (enunciado, editor, botón de ejecutar, resultado de tests).
- Que las propuestas sean realmente diferentes entre sí. Por ejemplo:
  - **A. Minimal oscuro**, enfocado tipo "modo concentración".
  - **B. Lúdico y colorido**, con gamificación visible (insignias, barras de XP).
  - **C. Estilo terminal / IDE**, monoespaciado, para gente que programa.
  - **D. Limpio tipo app educativa**, con tarjetas y mucho espacio en blanco.
- Incluye modo claro y oscuro donde aplique, y revisa que se vean bien en tamaño móvil.
- Dime cómo abrir cada una y **espera a que elija** (o combine elementos). Después, define los design tokens (colores, tipografía, espaciado) en la config de Tailwind y borra o archiva el design lab.

### Fase 2 — MVP: aritmética + SQL + guardado
- **Aritmética:** suma, resta, multiplicación y división, con niveles (dígitos, tiempo límite). Modo "60 segundos" y modo "20 preguntas". Retroalimentación inmediata y teclado numérico en pantalla para el móvil.
- **SQL:** worker con sql.js, de 15 a 20 retos con dificultad progresiva (SELECT, WHERE, JOIN, GROUP BY/HAVING, subconsultas, window functions). Tabla de resultados que se pueda leer en móvil.
- Guardado de cada intento en Dexie.
- Página de **historial** simple con exportación a CSV.
- **Entregable:** puedo usar la app a diario para aritmética y SQL.

### Fase 3 — PWA + deploy en AWS
- `vite-plugin-pwa`: manifest, íconos, instalable, funcionamiento offline del shell.
- Cachear los archivos WASM (sql.js y, después, Pyodide) **la primera vez que se usan**, no en el precache inicial, para no descargar decenas de MB al instalar.
- Aviso de "nueva versión disponible" (prompt de actualización del service worker).
- Infraestructura (ver sección 5) y pipeline de GitHub Actions.
- **Entregable:** la app en `https://brain.leonelnv.com`, instalable en el celular.

### Fase 4 — Python y TypeScript
- Worker de Pyodide con carga diferida e indicador de carga. Ejercicios con tests. Agregar ejercicios básicos de **pandas y NumPy** (cargar esos paquetes solo cuando se necesiten).
- Worker de TypeScript: transpilar con esbuild-wasm, ejecutar y capturar `console.log` y errores.
- De 15 a 20 retos por lenguaje.

### Fase 5 — Lectura de código + memoria + sesión diaria
- Retos de "¿qué imprime?", "encuentra el bug" y "complejidad Big-O".
- Juegos de memoria: n-back y secuencia de dígitos.
- **Sesión diaria:** unos 10 minutos que mezclan categorías, más la **racha** y una pantalla de resumen al final.

### Fase 6 — Dificultad adaptativa
- **Rating Elo** para el usuario (por categoría) y para cada ejercicio. Se actualiza después de cada intento; para la aritmética se puede considerar el tiempo.
- **Repetición espaciada** (FSRS o SM-2) para que vuelvan los retos fallados.
- El selector de ejercicios combina las dos cosas: ejercicios cerca de mi rating, más los pendientes de repaso.
- Gráficas de progreso (rating en el tiempo, precisión por tema).

### Fase 7 — Análisis de ML (fuera de la app)
- Carpeta `/analysis` con un notebook de Python que lee el export CSV.
- Análisis exploratorio (en qué temas fallo más, cómo cambia el tiempo de respuesta, a qué hora rindo mejor).
- Modelo para **predecir la probabilidad de acertar** un ejercicio (baseline con regresión logística y luego algo como gradient boosting), comparado contra la predicción del propio Elo.
- Escribir los hallazgos en el README o en un post.

### Opcional, más adelante
- Sincronización entre dispositivos con un backend serverless (API Gateway + Lambda + DynamoDB + Cognito).
- Generar nuevos retos con un LLM, siempre validados contra el esquema.

## 5. Despliegue en AWS (objetivo: costo $0)

Arquitectura para un sitio estático:

```
Navegador ──HTTPS──> CloudFront ──OAC──> S3 (bucket privado)
```

- **S3:** bucket privado con el `dist/` del build. "Block all public access" activado.
- **CloudFront:** distribución con **Origin Access Control (OAC)**. Configura `index.html` como raíz y una respuesta de error 403/404 → `/index.html` (código 200) para que funcione el ruteo de la SPA.
- **ACM:** certificado TLS gratuito para `brain.leonelnv.com`. **Tiene que crearse en `us-east-1`** para usarse con CloudFront.
- **DNS:** el dominio está en Hostinger. Para no pagar una hosted zone de Route 53, crea en Hostinger el **CNAME** `brain` → `xxxx.cloudfront.net` y el CNAME de validación de ACM.
- **Caché:** `index.html` y `sw.js` con `Cache-Control: no-cache`; los assets con hash con `max-age=31536000, immutable`.
- **CI/CD:** GitHub Actions → `npm ci && npm run build` → `aws s3 sync dist/ s3://... --delete` → invalidación de CloudFront para `/index.html` y `/sw.js`.
  - Autenticación con **OIDC** (rol de IAM asumido por GitHub). No uses access keys guardadas como secretos.
  - Rol con permisos mínimos: solo ese bucket y esa distribución.
- **Infraestructura como código (recomendado):** AWS CDK en TypeScript o Terraform en `/infra`. Que sea simple.
- **Control de costos:** crea un **AWS Budget de $1 USD** con alerta por correo.

## 6. Criterios de calidad
- TypeScript estricto, sin `any` injustificados.
- Tests unitarios para la lógica pura (generador de aritmética, validadores, Elo, repetición espaciada).
- Accesibilidad básica: foco visible, contraste correcto, botones táctiles de al menos 44 px.
- Lighthouse (PWA, performance) en verde para la página de inicio.
- README con capturas, arquitectura y una sección "Qué aprendí".

## 7. Cómo trabajar conmigo
- Una fase a la vez. Al final de cada una: resumen, cómo probarla y qué decisiones tomaste.
- Si algo del plan no te convence o hay una mejor alternativa, propónla antes de implementarla.
- Pregunta antes de agregar dependencias que no estén en el stack.
