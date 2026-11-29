# Palabras Encadenadas

Trabajo Final Integrador de **Interfaces de Usuario** (UNQ) – 2° cuatrimestre 2026.
Autora: **Coral Tolazzi**.

Juego hecho en React: el objetivo es formar la cadena más larga posible de palabras válidas antes de que se agote el tiempo.

![Captura del juego](docs/captura.png)

## Requisitos

- [Node.js](https://nodejs.org/) **20.19 o superior** (o 22.12+), que es lo que pide Vite 8. Incluye `npm`.
- [Git](https://git-scm.com/)
- Conexión a internet: las palabras se validan con la API de la cátedra (`https://word-api-hmlg.vercel.app`).

## Cómo descargar e instalar

```bash
git clone https://github.com/CoralTolazzi/unq-ui-coral-tolazzi-trabajo-final.git
cd unq-ui-coral-tolazzi-trabajo-final
npm install
```

También se puede bajar el `.zip` del release, descomprimirlo y correr `npm install` dentro de la carpeta.

## Cómo ejecutarlo localmente

```bash
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173) en el navegador.

Otros comandos:

| Comando           | Qué hace                                       |
| ----------------- | ---------------------------------------------- |
| `npm run build`   | Genera la versión de producción en `dist/`     |
| `npm run preview` | Sirve la versión de producción para probarla   |
| `npm run lint`    | Revisa el código con ESLint                    |

## Cómo se juega

1. La primera palabra puede ser cualquier palabra válida y arranca la cadena.
2. Cada palabra nueva tiene que existir en el diccionario, no puede estar repetida y tiene que empezar con la última letra de la anterior (por ejemplo `casa → árbol → luna`).
3. Cada letra suma 1 punto.
4. Hay 15 segundos por turno. El reloj arranca con la primera palabra y vuelve a 15 con cada palabra válida. Los intentos inválidos no lo reinician.
5. Si una palabra no vale, el juego dice por qué: no existe, ya fue utilizada o no respeta la regla de encadenamiento.
6. Cuando el reloj llega a 0 termina la partida: se muestran las palabras encadenadas y el puntaje final, y se guarda en el ranking.

## Extras implementados

- Interfaz responsive (celular, tablet y escritorio).
- Se pueden jugar varias partidas seguidas ("Jugar otra vez").
- Ranking local con los 10 mejores puntajes (nombre, puntaje, palabras y fecha), accesible desde el menú sin tener que jugar.
- Pantalla "Cómo jugar".

## Decisiones de diseño

- **Tildes**: para encadenar y para detectar palabras repetidas se ignoran las tildes (`casa → árbol` vale y `camion`/`camión` cuentan como la misma). La **ñ** sí es una letra distinta (`año` ≠ `ano`).
- **Primero validaciones locales, después la API**: formato (una sola palabra, solo letras), regla de encadenamiento y repetidas se chequean antes de llamar a la API, así no se hacen pedidos innecesarios.
- **Estado de carga**: mientras se valida, el botón dice "Validando…" y queda deshabilitado; no se pueden mandar dos palabras a la vez (evita condiciones de carrera con doble Enter o doble click).
- **Palabras mandadas a tiempo**: si el jugador manda una palabra antes de que el reloj llegue a 0, la partida espera la respuesta de la API. Si es válida, el reloj vuelve a 15; si no, termina la partida. Así no se pierde por la demora de la API.
- **Errores de la API**: si la API no responde o devuelve error, se avisa al jugador y la partida sigue; la palabra no se agrega y el reloj no se reinicia.
- **Feedback que no se pierde**: los mensajes quedan fijos debajo del input (no son toasts) hasta que se vuelve a escribir. Si la palabra es inválida no se borra: queda seleccionada para corregirla o reemplazarla.
- **Foco**: al empezar, el cursor ya está en el input del nombre y después en el de la palabra, y vuelve solo al input después de cada validación.
- **Ranking**: se guarda en `localStorage`. La lectura está protegida con `try/catch`, así que si los datos están rotos el juego sigue funcionando con el ranking vacío.

## Estructura

```
src/
├── components/
│   ├── game/        # Pantalla de juego: input, reloj, cadena, fin de partida, etc.
│   ├── layout/      # Fondo con nubes y encabezado con navegación
│   ├── pixel/       # Dibujos pixel art (nubes, ciudad y estrellas)
│   └── ranking/     # Tabla del ranking
├── constants/       # Valores del juego (segundos por turno, tamaño del ranking, URL de la API)
├── hooks/           # useGame (lógica de la partida) y useCountdown (reloj)
├── pages/           # Menú, Jugar, Ranking y Cómo jugar
├── services/        # API de palabras y localStorage
└── utils/           # Funciones puras sobre palabras (normalizar, encadenar, puntaje)
```
