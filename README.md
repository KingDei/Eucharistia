# Eucharistia · El misterio de la fe

![Cáliz y hostia en el altar](public/altar.webp)

Guía gratuita en español para comprender y preparar la celebración de la Santa Misa en el rito romano. Cada momento explica qué sucede, propone una forma de participar y remite al Misal.

## [Tradiciones litúrgicas](https://kingdei.github.io/Eucharistia/#tradiciones)

La guía y la animación actuales corresponden al **rito romano de la tradición latina, con origen en Roma, Italia**.

| N.º | Tradición | Origen histórico | Estado |
| --- | --- | --- | --- |
| 1 | Latina · Rito romano | Roma, Italia | [Ver animación](https://kingdei.github.io/Eucharistia/#escena-1) |
| 2 | Bizantina | Constantinopla | Próximamente |
| 3 | Alejandrina | Alejandría, Egipto | Próximamente |
| 4 | Antioquena o siríaca occidental | Antioquía | Próximamente |
| 5 | Armenia | Armenia | Próximamente |
| 6 | Caldea o siríaca oriental | Mesopotamia | Próximamente |

## La Misa del rito romano

| Parte | Momentos |
| --- | --- |
| I · Ritos iniciales | 01–05 |
| II · Liturgia de la Palabra | 06–12 |
| III · Liturgia eucarística, incluido el rito de la comunión | 13–23 |
| IV · Ritos de conclusión | 24–25 |

## Guía y Misa animada

[Leer la guía](https://kingdei.github.io/Eucharistia/#misa) · [Ver las 65 escenas](https://kingdei.github.io/Eucharistia/#escena-1)

Cada lectura abre la escena correspondiente. Desde el reproductor se puede volver a la explicación y guardarla. La última lectura y la última escena se recuerdan por separado. Activa Voz para escuchar la narración con las voces disponibles en el navegador.

El reproductor de React (src/Player.tsx) coordina el texto de src/escenas.json con la animación Canvas 2D de src/illustration.js. El arreglo firstScene enlaza los 25 momentos y las 65 escenas.

## Lectura

Abre el recorrido o elige un momento desde el índice. El marcador guarda una lectura y **Aa** aumenta la letra. El progreso y los guardados permanecen en el navegador. Al borrar los datos del sitio se pierden. Sin registro ni sincronización.

La PWA almacena la guía y sus recursos locales después de la primera carga en HTTPS o localhost. Los enlaces externos requieren conexión.

## Desarrollo

![React](https://img.shields.io/badge/React-20232a?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white) ![PWA](https://img.shields.io/badge/PWA-563d7c?logo=pwa)

Con Node.js 22 o posterior y pnpm 11, ejecuta en la raíz del proyecto

```sh
pnpm install --frozen-lockfile
pnpm build
python3 -m http.server 8080 --directory dist
```

Abre http://localhost:8080. Para publicar, sirve el contenido de dist sobre HTTPS.

- React y TypeScript gestionan las vistas y la navegación por fragmentos en src/app.tsx.
- src/misa.json contiene título, referencia, explicación y propuesta de participación. Si cambia el número de momentos, ajusta también los límites en app.tsx.
- esbuild empaqueta la aplicación y las fuentes locales. build.mjs genera el service worker.
- Cormorant Garamond e Inter se distribuyen mediante Fontsource. Los iconos de interfaz son de Lucide. Portada generada con IA.

## Fuentes

- [Instrucción General del Misal Romano, 46–90](https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_sp.html)
- [Catecismo de la Iglesia Católica, 1322–1419](https://www.vatican.va/archive/catechism_sp/p2s2c1a3_sp.html)

Material catequético independiente. Las explicaciones son síntesis propias. Pueden existir adaptaciones locales.

Los objetos 3D, el atlas, los santos, la teología y la vida eucarística quedan para futuras fases.
